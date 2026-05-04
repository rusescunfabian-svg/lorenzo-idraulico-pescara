"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Idraulica",
    desc: "Riparazioni, perdite, ristrutturazioni bagni e cucine, impianti nuovi e manutenzione.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v3m0 12v3M6.6 6.6l2.1 2.1m6.6 6.6l2.2 2.2M3 12h3m12 0h3M6.6 17.4l2.1-2.1m6.6-6.6l2.2-2.2" />
      </svg>
    ),
  },
  {
    title: "Impianti elettrici",
    desc: "Civile e piccola industriale: messa a norma, quadri, illuminazione e diagnosi guasti.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: "Certificazioni gas",
    desc: "Certificati di conformità, verifiche impianti e supporto per la sicurezza domestica.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Caldaie e climatizzazione",
    desc: "Sostituzione caldaia, messa in servizio, bilanciamento e consulenza sulla scelta.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
      </svg>
    ),
  },
  {
    title: "Ecobonus e agevolazioni",
    desc: "Orientamento sulle detrazioni fiscali e documentazione per interventi efficienti.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export function Services() {
  return (
    <section id="servizi" className="scroll-mt-24 border-t border-line bg-surface/30 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Cosa facciamo
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Un unico referente per idraulica, elettrico e gas
          </h2>
          <p className="mt-4 text-muted">
            Dalla prima chiamata al collaudo finale: lavoriamo con materiali di qualità e
            procedure trasparenti, così il risultato regge nel tempo.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="group relative overflow-hidden rounded-2xl border border-line bg-background/40 p-6 shadow-sm transition hover:border-accent/25 hover:bg-background/70"
            >
              <div className="mb-4 inline-flex rounded-xl border border-line bg-surface/80 p-3 text-accent transition group-hover:border-accent/30">
                {s.icon}
              </div>
              <h3 className="font-display text-xl text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
