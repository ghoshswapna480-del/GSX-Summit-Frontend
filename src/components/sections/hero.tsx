// Server Component — renders static summit content and a decorative graphic without browser state.
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-[var(--gsx-background)]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[44%] border-l border-[var(--gsx-rule-quiet)] lg:block" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-[var(--space-12)] px-[var(--space-6)] py-[var(--space-16)] sm:py-[var(--space-20)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-[var(--space-8)] lg:py-[var(--space-24)]">
        <div className="relative z-10 max-w-3xl">
          <p className="mb-[var(--space-6)] inline-flex items-center gap-[var(--space-3)] text-sm font-semibold text-[var(--gsx-primary-text)]">
            <span aria-hidden="true" className="h-[2px] w-8 bg-[var(--gsx-primary)]" />
            GSX Innovation Summit 2027
          </p>
          <h1 id="hero-title" className="max-w-3xl text-[var(--font-size-3xl)] font-semibold leading-[0.91] tracking-[-0.075em] text-[var(--gsx-foreground)] sm:text-[var(--font-size-4xl)] lg:text-[var(--font-size-5xl)]">
            Ideas in<br />motion<span className="text-[var(--gsx-primary)]">.</span>
          </h1>
          <p className="mt-[var(--space-8)] max-w-lg text-[var(--font-size-lg)] leading-relaxed text-[var(--gsx-muted-foreground)] sm:text-[var(--font-size-xl)]">
            Meet the people shaping what comes next.
          </p>
          <div className="mt-[var(--space-10)] flex flex-col gap-[var(--space-4)] sm:flex-row sm:items-center">
            <a href="#about" className="inline-flex min-h-12 items-center justify-center gap-[var(--space-4)] rounded-[var(--radius-md)] bg-[var(--gsx-primary)] px-[var(--space-6)] font-semibold text-[var(--gsx-primary-foreground)] shadow-[var(--gsx-shadow-raised)] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:bg-[var(--gsx-primary-hover)] active:bg-[var(--gsx-primary-active)] focus-visible:outline-offset-4">
              Explore the summit
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-5"><path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <a href="#program" className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-md)] px-[var(--space-5)] font-semibold text-[var(--gsx-foreground)] underline decoration-[var(--gsx-border-strong)] underline-offset-4 transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:text-[var(--gsx-primary-text)] focus-visible:outline-offset-4">
              See what’s ahead
            </a>
          </div>
          <p className="mt-[var(--space-12)] text-sm text-[var(--gsx-muted-foreground)]">A gathering for ideas, people, and possibility.</p>
        </div>

        <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[34rem]">
          <div className="absolute inset-[8%] rounded-full border border-[var(--gsx-rule-quiet)]" />
          <div className="absolute inset-[18%] rounded-full border border-[var(--gsx-rule-quiet)]" />
          <div className="absolute inset-[28%] rounded-full border border-[var(--gsx-rule-quiet)]" />
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[var(--gsx-rule-quiet)]" />
          <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[var(--gsx-rule-quiet)]" />
          <div className="absolute inset-[14%] rotate-45 rounded-[var(--radius-xl)] border border-[var(--gsx-border)]" />
          <div className="absolute left-[21%] top-[13%] size-[14%] rounded-full bg-[var(--gsx-primary)] shadow-[var(--gsx-shadow-overlay)]" />
          <div className="absolute bottom-[17%] right-[13%] size-[9%] rounded-full border-[var(--space-2)] border-[var(--gsx-secondary)] bg-[var(--gsx-background)]" />
          <div className="absolute inset-[29%] grid place-items-center rounded-full bg-[var(--gsx-card)] shadow-[var(--gsx-shadow-raised)]">
            <div className="text-center">
              <span className="block text-[var(--font-size-4xl)] font-semibold leading-none tracking-[-0.09em] text-[var(--gsx-foreground)] sm:text-[var(--font-size-5xl)]">27</span>
              <span className="mt-[var(--space-2)] block text-xs font-semibold tracking-[0.18em] text-[var(--gsx-primary-text)]">GSX</span>
            </div>
          </div>
          <div className="absolute bottom-[10%] left-[7%] max-w-[9rem] text-sm leading-snug text-[var(--gsx-muted-foreground)]">One gathering.<br />Many directions.</div>
          <div className="absolute right-[2%] top-[13%] max-w-[7rem] text-right text-sm font-semibold leading-snug text-[var(--gsx-foreground)]">Ideas find<br />their people.</div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute bottom-0 left-0 h-[var(--space-1)] w-1/3 bg-[var(--gsx-primary)]" />
    </section>
  );
}
