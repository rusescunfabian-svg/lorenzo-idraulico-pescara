"use client";

import { motion } from "framer-motion";

const PHONE_TEL = "tel:+393291341844";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div
        className="pointer-events-none absolute inset-0 bg-hero-glow"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[length:48px_48px] bg-grid-fade opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-muted backdrop-blur"
        >
          <span className="text-accent">Pescara</span>
          <span className="text-line">·</span>
          <span>Provincia</span>
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-display text-balance text-4xl font-medium leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
        >
          Impianti che durano.
          <span className="mt-2 block bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent sm:mt-3">
            Interventi da professionisti.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
        >
          Idraulico ed elettricista con squadra collaudata sul campo: risolviamo
          emergenze e progetti con la stessa cura — dalla piccola riparazione alla
          sostituzione caldaia e alle pratiche per l&apos;Ecobonus.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <a
            href={PHONE_TEL}
            className="inline-flex h-14 items-center justify-center rounded-full bg-accent px-8 text-base font-semibold text-background shadow-[0_0_40px_-8px_rgba(212,175,55,0.55)] transition hover:bg-accent-dim"
          >
            Chiama ora — 329 134 1844
          </a>
          <a
            href="#servizi"
            className="inline-flex h-14 items-center justify-center rounded-full border border-line bg-surface/50 px-8 text-base font-semibold text-foreground backdrop-blur transition hover:border-accent/35"
          >
            Scopri i servizi
          </a>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-16 grid gap-6 border-t border-line pt-10 sm:grid-cols-3"
        >
          {[
            { k: "Affidabilità", v: "Puntualità e chiarezza su tempi e costi." },
            { k: "Competenza", v: "Tecnici con esperienza diretta in cantiere." },
            { k: "Passione", v: "Curiamo ogni dettaglio come fosse casa nostra." },
          ].map((item) => (
            <div key={item.k}>
              <dt className="font-display text-lg text-foreground">{item.k}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">{item.v}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
