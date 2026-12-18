import { NextResponse } from "next/server";
import { saveLead } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const hits = new Map<string, number[]>();
let globalHits: number[] = [];

function clientKey(req: Request) {
  const fwd = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return fwd || req.headers.get("x-real-ip") || "";
}

function limited(key: string) {
  const now = Date.now();
  globalHits = globalHits.filter((t) => now - t < 60_000);
  if (globalHits.length >= 30) return true;
  globalHits.push(now);

  if (!key) return false;
  const prev = (hits.get(key) ?? []).filter((t) => now - t < 10 * 60_000);
  if (prev.length >= 5) {
    hits.set(key, prev);
    return true;
  }
  prev.push(now);
  hits.set(key, prev);
  if (hits.size > 5000) hits.clear();
  return false;
}

function allowed(req: Request) {
  const site = req.headers.get("sec-fetch-site");
  if (site === "same-origin" || site === "none") return true;
  if (site) return false;
  const origin = req.headers.get("origin");
  return origin !== null && origin !== "null";
}

function clean(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function bad(error: string, status = 400) {
  return NextResponse.json({ ok: false, error }, { status });
}

export async function POST(req: Request) {
  if (!allowed(req)) return bad("Richiesta non valida.", 403);

  const len = Number(req.headers.get("content-length") || 0);
  if (Number.isFinite(len) && len > 12_000) return bad("Richiesta troppo lunga.", 413);
  if (limited(clientKey(req))) return bad("Troppe richieste. Riprova tra qualche minuto.", 429);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return bad("Dati non leggibili.");
  }
  if (!body || typeof body !== "object") return bad("Dati non validi.");

  const data = body as Record<string, unknown>;
  if (typeof data.company_url === "string" && data.company_url.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = clean(data.name, 80);
  const company = clean(data.company, 160);
  const email = clean(data.email, 120).toLowerCase();
  const phone = clean(data.phone, 40);
  const process = clean(data.process, 600);

  if (name.length < 2) return bad("Scrivi il tuo nome.");
  if (company.length < 2) return bad("Scrivi azienda o sito.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad("Email non valida.");
  if (phone && !/^[0-9+()./\s-]{6,40}$/.test(phone)) return bad("Telefono non valido.");
  if (process.length < 8) return bad("Dicci quale processo o costo vuoi affrontare per primo.");

  try {
    await saveLead({ name, company, email, phone: phone || null, process });
  } catch {
    console.error("lead insert failed");
    return bad("Non siamo riusciti a salvare la richiesta. Riprova tra un attimo.", 500);
  }

  return NextResponse.json({ ok: true });
}
