import { Reveal } from "@/components/Reveal";

const STEPS = [
  {
    n: "01",
    title: "Setup rapido",
    lead: "Entriamo sui processi prioritari e mettiamo online i primi agenti e sistemi.",
    support: "Partiamo da dove perdi tempo o margine. Non da un workshop di sei settimane.",
  },
  {
    n: "02",
    title: "2 settimane gratis sul campo",
    lead: "Usi davvero i nostri prodotti nel tuo business, misuri risultati reali. Zero vincoli.",
    support: "Ore tolte, errori in meno, richieste che non cadono. Numeri tuoi.",
  },
  {
    n: "03",
    title: "Continui solo se ti conviene",
    lead: "Setup iniziale + fee di mantenimento molto bassa su misura, con aggiornamenti continui sul filo del rasoio.",
    support: "Se i numeri non tornano, non continui. Nessun canone partito in silenzio.",
  },
];

export function How() {
  return (
    <section className="section" id="come">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <p className="kicker">04 — Come funziona</p>
            <h2 className="display">Tre passi. Poi decidi tu.</h2>
            <p className="deck">Niente percorso di sei mesi prima di vedere un pezzo acceso.</p>
          </div>
        </Reveal>
        <Reveal>
          <ol className="steps">
            {STEPS.map((step) => (
              <li className="step" key={step.n}>
                <div className="step-no">{step.n}</div>
                <div>
                  <h3>{step.title}</h3>
                  <p className="lead">{step.lead}</p>
                  <p className="support">{step.support}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
