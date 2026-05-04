const PHONE_TEL = "tel:+393291341844";

export function Footer() {
  return (
    <footer id="contatti" className="scroll-mt-24 pb-12 pt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 border-t border-line pt-12 sm:flex-row sm:justify-between">
          <div>
            <p className="font-display text-lg text-foreground">Lorenzo Di Giovannantonio</p>
            <p className="mt-1 text-sm text-muted">Idraulico · Elettricista — Pescara</p>
            <a
              href={PHONE_TEL}
              className="mt-4 inline-block text-lg font-semibold text-accent hover:text-accent-dim"
            >
              329 134 1844
            </a>
          </div>
          <div className="text-sm text-muted">
            <p className="font-medium text-foreground">Zone servite</p>
            <p className="mt-2">Pescara e provincia — interventi su appuntamento.</p>
          </div>
        </div>
        <p className="mt-10 text-center text-xs text-muted/80">
          © {new Date().getFullYear()} Lorenzo Di Giovannantonio. Tutti i diritti riservati.
        </p>
      </div>
    </footer>
  );
}
