"use client";

import { useEffect, useState } from "react";

const LINKS = [
  ["#metodo", "Metodo"],
  ["#cosa", "Cosa costruiamo"],
  ["#come", "Come funziona"],
  ["#prezzi", "Prezzi"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="header" id="top">
      <div className="header-inner">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true" />
          FILO DEL RASOIO
        </a>
        <nav className="nav" aria-label="Sezioni">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Chiudi" : "Menu"}
          </button>
          <a className="btn btn-small" href="#prova">
            <span className="cta-long">Prova gratis 2 settimane</span>
            <span className="cta-short">Prova gratis</span>
          </a>
        </div>
      </div>
      {open ? (
        <nav className="menu" id="menu-mobile" aria-label="Sezioni">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
