import { Reveal } from "@/components/Reveal";

export function Pricing() {
  return (
    <section className="section" id="prezzi">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <p className="kicker">05 — Offerta</p>
            <h2 className="display">Prima lo provi. Poi, solo se ti conviene, lo tieni.</h2>
          </div>
        </Reveal>
        <Reveal>
          <div className="price">
            <div className="price-trial">
              <div>
                <p className="kicker">Prova gratuita</p>
                <p className="price-figure">0 €</p>
                <p className="kicker" style={{ marginBottom: 12 }}>
                  2 settimane
                </p>
                <p>
                  Sul tuo business, non in una sandbox. Agenti e sistemi accesi su un processo
                  reale. Alla fine hai i numeri per decidere. Nessun vincolo, nessun canone partito
                  da solo.
                </p>
              </div>
              <div className="price-actions">
                <a className="btn" href="#prova">
                  Parti dalle 2 settimane <span className="arrow">→</span>
                </a>
              </div>
            </div>
            <div>
              <article className="term">
                <p className="kicker">Dopo la prova</p>
                <h3>Setup iniziale</h3>
                <p>
                  Una tantum, solo se continui. Si definisce sui processi che mettiamo in
                  produzione: quanti flussi, quanta integrazione, quanto è intricato lo stack. Te lo
                  scriviamo prima. In questa pagina non c&apos;è una cifra inventata.
                </p>
              </article>
              <article className="term">
                <h3>Fee di mantenimento</h3>
                <p>
                  Molto bassa, su misura, variabile in base ai bisogni e allo stack. Copre gli
                  aggiornamenti continui: modelli, agenti, piattaforme. Non è un pacchetto
                  preconfezionato e non è il costo di rifare tutto tra tre mesi.
                </p>
              </article>
            </div>
          </div>
          <p className="fineprint">
            Un follow-up commerciale e una piattaforma interna non costano la stessa cosa. Il modello
            è fisso: prova, poi setup, poi fee bassa. I numeri arrivano quando sappiamo il processo.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
