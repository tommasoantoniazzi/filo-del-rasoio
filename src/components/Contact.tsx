"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";

type Status = "idle" | "sending" | "sent" | "error";

const EMPTY = {
  name: "",
  company: "",
  email: "",
  phone: "",
  process: "",
  company_url: "",
};

export function Contact() {
  const [fields, setFields] = useState(EMPTY);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const set = (key: keyof typeof EMPTY) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((current) => ({ ...current, [key]: event.target.value }));
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = fields.name.trim();
    const company = fields.company.trim();
    const email = fields.email.trim();
    const phone = fields.phone.trim();
    const process = fields.process.trim();

    if (name.length < 2) return fail("Scrivi il tuo nome.");
    if (company.length < 2) return fail("Scrivi azienda o sito.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Email non valida.");
    if (phone && !/^[0-9+()./\s-]{6,40}$/.test(phone)) return fail("Telefono non valido.");
    if (process.length < 8) return fail("Dicci quale processo o costo vuoi affrontare per primo.");

    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/prova", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, company, email, phone, process, company_url: fields.company_url }),
      });
      const data = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!response.ok || !data?.ok) {
        setStatus("error");
        setError(data?.error || "Non siamo riusciti a inviare. Riprova.");
        return;
      }
      setStatus("sent");
    } catch {
      setStatus("error");
      setError("Connessione interrotta. Riprova.");
    }
  }

  function fail(message: string) {
    setStatus("error");
    setError(message);
  }

  return (
    <section className="section" id="prova">
      <div className="wrap contact-grid">
        <Reveal>
          <p className="kicker">Prova gratuita</p>
          <h2 className="display">Dimmi il processo. Partiamo da lì.</h2>
          <p className="deck">
            Due settimane gratuite. Ti rispondiamo con come lo metteremmo in campo, non con una
            brochure.
          </p>
        </Reveal>

        <Reveal delay={80}>
          {status === "sent" ? (
            <div className="success" role="status">
              <h3>Richiesta ricevuta{fields.name.trim() ? `, ${fields.name.trim().split(" ")[0]}` : ""}.</h3>
              <p>
                Ti scriviamo per far partire le due settimane sul processo che hai indicato. Nel
                frattempo non parte nessun vincolo.
              </p>
              <button
                type="button"
                className="btn btn-line"
                onClick={() => {
                  setFields(EMPTY);
                  setStatus("idle");
                  setError("");
                }}
              >
                Invia un&apos;altra richiesta
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="nome">Nome</label>
                  <input id="nome" name="name" autoComplete="name" maxLength={80} value={fields.name} onChange={set("name")} required />
                </div>
                <div className="field">
                  <label htmlFor="azienda">Azienda / Sito</label>
                  <input
                    id="azienda"
                    name="organization"
                    autoComplete="organization"
                    maxLength={160}
                    value={fields.company}
                    onChange={set("company")}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={120}
                    value={fields.email}
                    onChange={set("email")}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="telefono">
                    Telefono / WhatsApp <span className="optional">opzionale</span>
                  </label>
                  <input
                    id="telefono"
                    name="tel"
                    type="tel"
                    autoComplete="tel"
                    maxLength={40}
                    value={fields.phone}
                    onChange={set("phone")}
                  />
                </div>
                <div className="field span-2">
                  <label htmlFor="processo">
                    Quale processo vuoi velocizzare o quale costo vuoi tagliare per primo?
                  </label>
                  <textarea
                    id="processo"
                    name="process"
                    maxLength={600}
                    value={fields.process}
                    onChange={set("process")}
                    placeholder="Es. il follow-up dei preventivi, o le ore perse a sollecitare le fatture."
                    required
                  />
                </div>
                <div className="hp" aria-hidden="true">
                  <label htmlFor="company_url">Sito</label>
                  <input
                    id="company_url"
                    name="company_url"
                    tabIndex={-1}
                    autoComplete="off"
                    value={fields.company_url}
                    onChange={set("company_url")}
                  />
                </div>
              </div>
              <div className="form-actions">
                <button className="btn" type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "Invio…" : "Richiedi le 2 settimane"}
                  {status === "sending" ? null : <span className="arrow">→</span>}
                </button>
                {error ? (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                ) : (
                  <p className="form-note">Usiamo questi dati solo per ricontattarti sulla prova. Niente newsletter.</p>
                )}
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
