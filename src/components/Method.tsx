import { Reveal } from "@/components/Reveal";

const ROWS = [
  {
    theirs: "Vendono un progetto, lo consegnano, passano oltre.",
    ours: "Restiamo sul flusso. Il sistema non resta fermo al giorno della consegna.",
  },
  {
    theirs: "Aggiornano al trimestre, se il contratto lo dice.",
    ours: "Se esce un modello migliore, entra nel flusso questa settimana.",
  },
  {
    theirs: "Per cambiare un pezzo fermano tutto: scope, preventivo, attesa.",
    ours: "I moduli si sganciano. Si sostituisce il pezzo. Il business non si interrompe.",
  },
  {
    theirs: "Paghi l'automazione e, tre mesi dopo, paghi il rifacimento.",
    ours: "Setup una volta. Poi una fee bassa per tenere lo stack al passo.",
  },
];

export function Method() {
  return (
    <section className="section" id="metodo">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <p className="kicker">01 — Metodo</p>
            <h2 className="display">Sul filo del rasoio.</h2>
            <p className="deck">
              Un&apos;agenzia tradizionale vende un progetto chiuso. Lo consegna e sparisce. In novanta
              giorni il modello è un altro, l&apos;agente non regge i casi veri, la piattaforma è da
              rifare. Nel mezzo il business aspetta il prossimo sprint.
            </p>
            <p className="deck">
              Noi aggiorniamo e sostituiamo modelli, agenti e piattaforme alla velocità del mercato.
              Il flusso resta acceso. Non si ferma per inseguire la tecnologia.
            </p>
          </div>
        </Reveal>

        <div className="compare">
          <div className="compare-head">
            <span>Le solite agenzie</span>
            <span>Filo del Rasoio</span>
          </div>
          {ROWS.map((row, index) => (
            <Reveal key={row.ours} className="cmp-row" delay={index * 50}>
              <div>
                <p className="cmp-k theirs">Loro</p>
                <p className="theirs">{row.theirs}</p>
              </div>
              <div>
                <p className="cmp-k">Noi</p>
                <p className="ours">{row.ours}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <blockquote className="quote">
            Non compri un impianto. Tieni chi lo cambia prima che diventi un costo.
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
