import { Reveal } from "@/components/Reveal";

export function Fit() {
  return (
    <section className="section" id="per-chi" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <p className="kicker">A chi serve</p>
            <h2 className="display">Il filo non è per tutti.</h2>
          </div>
        </Reveal>
        <Reveal>
          <div className="fit">
            <div className="fit-col">
              <p className="fit-sign">+ Per chi è</p>
              <h3>Chi ha un processo da muovere.</h3>
              <ul>
                <li>Sai già nominare il lavoro che ti costa tempo o margine.</li>
                <li>Vuoi vederlo girare nel tuo business, per due settimane, a 0 €.</li>
                <li>Ti serve chi sostituisce modelli e agenti senza fermare il resto.</li>
              </ul>
            </div>
            <div className="fit-col out">
              <p className="fit-sign">— Per chi non è</p>
              <h3>Chi cerca un progetto e poi il silenzio.</h3>
              <ul>
                <li>Cerchi un logo, una campagna o un corso su come usare un chatbot.</li>
                <li>Vuoi un sistema consegnato e abbandonato il giorno dopo.</li>
                <li>Vuoi un prezzo da listino prima di dire quale costo tagliare.</li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
