import { Reveal } from "@/components/Reveal";

const CARDS = [
  {
    n: "01",
    title: "Agenti AI operativi",
    lead: "Agenti che eseguono un lavoro preciso: qualificano, rispondono, aggiornano, chiudono il task. Quando il modello sotto non regge più, lo sostituiamo senza riscrivere il processo.",
    field:
      "Quaranta richieste a settimana, dieci seguite. L'agente qualifica, risponde al primo contatto e prepara la scheda. La persona entra solo dove serve un giudizio.",
  },
  {
    n: "02",
    title: "Piattaforme e sistemi interni su misura",
    lead: "Strumenti costruiti sul modo in cui lavori, non sul menu di un software già fatto. Ogni blocco si stacca: si cambia un pezzo senza rifare la piattaforma.",
    field:
      "Il team vive tra tre strumenti che non si parlano. Mettiamo una vista unica. Se un tool muore o ne esce uno migliore, si stacca il connettore. Non si rifà l'azienda.",
  },
  {
    n: "03",
    title: "Automazione acquisizione & vendite",
    lead: "Dal primo contatto al follow-up. Meno richieste lasciate raffreddare, risposte in minuti, una pipeline che non dipende da chi è in ferie.",
    field:
      "I preventivi partono tardi e il sollecito è «quando ci penso». Il sistema manda la proposta, vede chi non risponde e riapre la conversazione con il contesto giusto.",
  },
  {
    n: "04",
    title: "Operatività e back-office senza colli di bottiglia",
    lead: "Documenti, solleciti, coordinamento. Il collo di bottiglia esce dalle persone ed entra in un flusso che si può aggiornare.",
    field:
      "Fatture, solleciti e controlli mangiano due giornate a settimana. L'agente prepara, isola le eccezioni e lascia all'umano solo ciò che non torna.",
  },
];

export function Build() {
  return (
    <section className="section" id="cosa">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <p className="kicker">03 — Cosa costruiamo</p>
            <h2 className="display">Moduli che si cambiano.</h2>
            <p className="deck">
              Quattro famiglie di sistemi. Tutte modulari, tutte sostituibili al volo quando il
              mercato si sposta. Nessuna è un matrimonio con un fornitore.
            </p>
          </div>
        </Reveal>
        <div className="build-grid">
          {CARDS.map((card, index) => (
            <Reveal key={card.n} delay={index * 60}>
              <article className="build-card">
                <p className="card-index">{card.n}</p>
                <h3>{card.title}</h3>
                <p className="card-lead">{card.lead}</p>
                <div className="card-case">
                  <p className="kicker">Sul campo</p>
                  <p>{card.field}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="closing">
            Tutto è modulare. Si sostituisce un pezzo alla volta, al volo, senza spegnere gli altri.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
