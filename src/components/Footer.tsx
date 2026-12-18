const LINKS = [
  ["#metodo", "Metodo"],
  ["#cosa", "Cosa costruiamo"],
  ["#come", "Come funziona"],
  ["#faq", "Domande"],
  ["#prezzi", "Prezzi"],
  ["#prova", "Prova gratis"],
] as const;

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="brand-lock">FILO DEL RASOIO</p>
          <p className="footer-sub">
            AI agency di Tommaso Antoniazzi.
            <br />
            Sistemi aggiornati alla velocità del mercato.
          </p>
        </div>
        <nav className="footer-links" aria-label="Piè di pagina">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
      </div>
      <div className="wrap footer-base">
        <p>© 2026 Filo del Rasoio</p>
        <p>Prova gratuita di 2 settimane. Poi solo se ti conviene.</p>
      </div>
    </footer>
  );
}
