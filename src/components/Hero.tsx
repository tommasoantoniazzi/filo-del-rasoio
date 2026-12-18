"use client";

import { useRef, useState } from "react";
import { heroMotion } from "@/lib/hero-motion";

const PRESETS = [
  { value: 0, label: "0% · Le solite agenzie" },
  { value: 50, label: "50% · Sul filo" },
  { value: 100, label: "100% · Filo del Rasoio" },
] as const;

function activePreset(split: number) {
  if (split <= 1) return 0;
  if (split >= 99) return 100;
  if (split >= 49 && split <= 51) return 50;
  return null;
}

export function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [split, setSplit] = useState(50);
  const [dragging, setDragging] = useState(false);
  const motion = heroMotion(split);
  const active = activePreset(split);

  const move = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(0, Math.min(100, next)));
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      /* pointer already released */
    }
    setDragging(true);
    move(event.clientX);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    move(event.clientX);
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        /* already released */
      }
    }
    setDragging(false);
  };

  const glide = dragging ? "none" : "opacity 180ms ease, transform 220ms ease";

  return (
    <section className="hero-wrap" aria-label="Hero">
      <h1 className="sr-only">
        Filo del Rasoio. Un&apos;agency AI che aggiorna i tuoi sistemi alla velocità del mercato.
      </h1>
      <div
        ref={stageRef}
        className={`stage${dragging ? " dragging" : ""}`}
        data-testid="hero-stage"
        data-split={split.toFixed(1)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className="neg-layer" data-testid="hero-dark">
          <div
            className="hero-copy"
            aria-hidden={motion.negOpacity === 0}
            style={{
              opacity: motion.negOpacity,
              transform: `translateX(${motion.negShiftX}%)`,
              transition: glide,
              color: "#FFFFFF",
            }}
          >
            <p className="eyebrow">LE SOLITE AGENZIE</p>
            <p className="hero-title">Ti consegnano un sistema oggi. Tra tre mesi è già da buttare.</p>
            <p className="hero-sub">
              Senza un team che cambia i pezzi al volo, paghi per automazioni che invecchiano prima di
              ripagarsi.
            </p>
          </div>
        </div>

        <div className="sky-layer" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
          <img
            className="sky"
            src="/sky-clouds.jpg"
            alt=""
            data-testid="sky"
            draggable={false}
          />
          <div className="sky-copy">
            <div
              className="hero-copy"
              aria-hidden={motion.posOpacity === 0}
              style={{
                opacity: motion.posOpacity,
                transform: `translateX(${motion.posShiftX}%)`,
                transition: glide,
                color: "#0A1424",
                textShadow: "0 2px 20px rgba(255,255,255,0.65)",
              }}
            >
              <p className="eyebrow">LA TUA AI AGENCY SUL FILO DEL RASOIO</p>
              <p className="hero-title">
                Un&apos;agency AI che aggiorna i tuoi sistemi alla velocità del mercato.
              </p>
              <p className="hero-sub">
                Progettiamo, sostituiamo e ottimizziamo i tuoi flussi AI ogni settimana. Tu incassi, noi
                teniamo il passo.
              </p>
            </div>
          </div>
        </div>

        <img
          className="rope"
          src="/guy-rope.png"
          alt=""
          draggable={false}
          style={{ left: `${split}%` }}
        />
      </div>

      <div className="hero-ui">
        <div className="pills" role="group" aria-label="Posizioni del filo">
          {PRESETS.map((preset) => (
            <button
              key={preset.value}
              type="button"
              className="pill"
              aria-pressed={active === preset.value}
              onClick={() => {
                setDragging(false);
                setSplit(preset.value);
              }}
            >
              {preset.label}
            </button>
          ))}
        </div>
        <div className="slider-row">
          <span>0</span>
          <input
            className="range"
            type="range"
            min={0}
            max={100}
            step={0.1}
            value={split}
            aria-label="Posizione del filo"
            aria-valuetext={
              split <= 14 ? "Le solite agenzie" : split >= 86 ? "Filo del Rasoio" : "Sul filo"
            }
            onPointerDown={() => setDragging(true)}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
            onChange={(event) => setSplit(Number(event.target.value))}
          />
          <span>{Math.round(split)}%</span>
        </div>
        <p className="hint">Trascina la corda, oppure usa lo slider</p>
      </div>
    </section>
  );
}
