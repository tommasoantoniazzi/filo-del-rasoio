const ITEMS = [
  "Modelli sostituiti appena il mercato si sposta",
  "Agenti operativi riscritti senza fermare il flusso",
  "Piattaforme interne a moduli staccabili",
  "Follow-up che non aspetta il lunedì",
  "Back-office senza la giornata persa",
  "Fee di mantenimento, non il rifacimento ogni trimestre",
];

export function Ticker() {
  const line = [...ITEMS, ...ITEMS];
  return (
    <div className="ticker">
      <div className="ticker-label">
        <span className="pulse" aria-hidden="true" />
        <span className="ticker-label-text">In movimento</span>
      </div>
      <div className="ticker-viewport" aria-hidden="true">
        <div className="ticker-track">
          {line.map((item, index) => (
            <span className="tick-item" key={`${item}-${index}`}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
