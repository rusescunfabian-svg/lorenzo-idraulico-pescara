"use client";

import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Ascolto e sopralluogo",
    body: "Capire il contesto, valutare sicurezza e tempi, stimare costi in modo chiaro.",
  },
  {
    step: "02",
    title: "Proposta e avvio lavori",
    body: "Materiali adeguati, coordinamento in cantiere e aggiornamenti durante l’intervento.",
  },
  {
    step: "03",
    title: "Collaudo e documentazione",
    body: "Verifiche finali, certificazioni dove richiesto e spazi lasciati ordinati.",
  },
];

export function Process() {
  return (
    <section id="come-lavoriamo" className="scroll-mt-24 border-t border-line bg-surface/30 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Metodo
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Come lavoriamo con voi
          </h2>
        </div>

        <ol className="mt-14 grid gap-6 lg:grid-cols-3">
          {steps.map((s, i) => (
            <motion.li
              key={s.step}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="relative rounded-2xl border border-line bg-background/50 p-6"
            >
              <span className="font-display text-4xl font-medium text-accent/80">{s.step}</span>
              <h3 className="mt-3 font-display text-xl text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
