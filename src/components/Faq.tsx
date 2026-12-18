"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";

const ITEMS = [
  {
    q: "Le due settimane sono davvero a 0 €?",
    a: "Sì. Usi i sistemi sul tuo processo. Nessun canone parte da solo. Alla fine decidi se continuare.",
  },
  {
    q: "Cosa succede, in concreto, in quei quattordici giorni?",
    a: "Scegliamo un processo. Accendiamo agenti o un pezzo di sistema sul lavoro vero. Guardi cosa si velocizza e cosa puoi smettere di pagare.",
  },
  {
    q: "Devo sostituire i tool che ho già?",
    a: "No. Si parte da quello che usi. Si aggiunge o si cambia solo il pezzo che non regge. Il resto continua a girare.",
  },
  {
    q: "Chi vede i dati del mio business?",
    a: "Solo chi lavora sul processo concordato, e solo per quel lavoro. Non li rivendiamo e non li usiamo per addestrare un modello nostro.",
  },
  {
    q: "La fee di mantenimento quanto è?",
    a: "Dipende da quanti flussi restano accesi e da quanto è complesso lo stack. Non c'è un listino in pagina: un follow-up e una piattaforma interna non costano uguale. Dopo la prova ti diciamo setup e fee in chiaro, e solo allora scegli.",
  },
  {
    q: "Se tra un mese il modello che usate è già vecchio?",
    a: "Lo sostituiamo noi, senza rifare il contratto da zero. La fee serve a questo: cambiare i pezzi, non aprire un ticket.",
  },
  {
    q: "E se dopo la prova mi fermo?",
    a: "Ti fermi. Quello che avevamo acceso per il test si spegne. Non resta un abbonamento.",
  },
  {
    q: "Ci serve un reparto IT?",
    a: "Serve una persona che conosce il processo. L'integrazione la facciamo noi. Se l'IT c'è, lavoriamo con loro.",
  },
];

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section" id="faq">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <p className="kicker">Domande</p>
            <h2 className="display">Prima di scrivere, le cose chiare.</h2>
          </div>
        </Reveal>
        <div className="faq">
          {ITEMS.map((item, index) => {
            const isOpen = open === index;
            return (
              <div className={`faq-item${isOpen ? " open" : ""}`} key={item.q}>
                <h3>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : index)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-icon" aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq-a">
                  <div className="faq-a-inner">
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
