"use client";

import { motion } from "framer-motion";

export function About() {
  return (
    <section id="perche-noi" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              L&apos;impresa
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              Collaboratori di comprovata esperienza sul campo
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              L&apos;impresa di <strong className="font-semibold text-foreground">Lorenzo Di Giovannantonio</strong> a{" "}
              <strong className="font-semibold text-foreground">Pescara</strong> si affida esclusivamente a tecnici
              che hanno maturato competenze in cantiere e sanno affrontare situazioni complesse senza improvvisare.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              I nostri tratti distintivi sono <strong className="text-foreground">affidabilità</strong>,{" "}
              <strong className="text-foreground">competenza</strong> e soprattutto{" "}
              <strong className="text-foreground">passione per il lavoro</strong> — valori che applichiamo in ogni
              intervento per offrirvi il miglior risultato possibile, con la serenità di aver scelto professionisti
              attenti ai dettagli.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative rounded-3xl border border-line bg-gradient-to-br from-surface to-background p-8 sm:p-10"
          >
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" aria-hidden />
            <blockquote className="relative font-display text-xl font-medium leading-snug text-foreground sm:text-2xl">
              &ldquo;Per qualsiasi riparazione idraulica o progetto impiantistico potete contattarci con fiducia:
              ascoltiamo il problema, proponiamo la soluzione giusta e la realizziamo con cura.&rdquo;
            </blockquote>
            <p className="relative mt-6 text-sm font-semibold uppercase tracking-wider text-accent">
              — Lorenzo Di Giovannantonio
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
