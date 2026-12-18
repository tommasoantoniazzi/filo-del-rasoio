import { Reveal } from "@/components/Reveal";

const GOALS = [
  {
    n: "01",
    title: "Test reale di agenti, piattaforme e sistemi AI direttamente nel tuo business.",
    text: "Non una demo in call. Il tuo flusso, le tue eccezioni, i tuoi numeri. Due settimane per vedere se regge il martedì mattina.",
  },
  {
    n: "02",
    title: "Velocizzazione drastica dei processi operativi.",
    text: "Quello che oggi aspetta una persona, un export e un copia-incolla, parte da solo. Il tempo esce dal processo.",
  },
  {
    n: "03",
    title: "Taglio netto di spese inutili su agenzie lente e manodopera ripetitiva.",
    text: "Meno ore pagate per rifare lo stesso gesto. Meno contratti tenuti in vita per aggiornare, una volta a trimestre, un sistema già vecchio.",
  },
  {
    n: "04",
    title: "Aumento di fatturato e margini.",
    text: "Più capacità commerciale e operativa senza assumere per coprire il ripetitivo. Il margine sta nelle ore che non bruci e nelle richieste che non perdi.",
  },
];

export function Goals() {
  return (
    <section className="section" id="obiettivi" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <p className="kicker">02 — Per l&apos;azienda</p>
            <h2 className="display">Quattro risultati. Nient&apos;altro.</h2>
            <p className="deck">
              Non vendiamo trasformazione digitale. Entriamo su un processo e lo spostiamo. La prova
              si misura su queste quattro cose.
            </p>
          </div>
        </Reveal>
        <div className="goals">
          {GOALS.map((goal, index) => (
            <Reveal key={goal.n} className="goal" delay={index * 70}>
              <span className="goal-no">{goal.n}</span>
              <h3>{goal.title}</h3>
              <p>{goal.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
