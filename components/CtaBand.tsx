const PHONE_TEL = "tel:+393291341844";
const WHATSAPP = "https://wa.me/393291341844";

export function CtaBand() {
  return (
    <section className="border-y border-line bg-gradient-to-r from-surface via-background to-surface py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <h2 className="font-display text-2xl font-medium text-foreground sm:text-3xl">
            Emergenza o progetto?
          </h2>
          <p className="mt-2 max-w-xl text-muted">
            Chiamate per un intervento rapido a Pescara e in provincia. Vi rispondiamo al più presto.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a
            href={PHONE_TEL}
            className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-background transition hover:bg-accent-dim"
          >
            Chiama 329 134 1844
          </a>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full border border-line bg-surface/60 px-6 text-sm font-semibold text-foreground transition hover:border-accent/35"
          >
            Messaggio WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
