// Server Component — static event content needs no browser state or event handlers.
import { eventConfig } from "@/config/event";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="overflow-hidden bg-[var(--gsx-background)]">
      <div className="mx-auto grid max-w-7xl items-center gap-[var(--space-12)] px-[var(--space-6)] py-[var(--space-16)] md:grid-cols-2 md:py-[var(--space-20)]">
        <div className="max-w-2xl">
          {(eventConfig.dateLabel || eventConfig.locationLabel) && <p className="mb-[var(--space-4)] text-sm font-semibold uppercase tracking-[0.18em] text-[var(--gsx-primary-text)]">{[eventConfig.dateLabel, eventConfig.locationLabel].filter(Boolean).join(" · ")}</p>}
          <h1 id="hero-title" className="text-5xl font-bold leading-[1.05] tracking-tight text-[var(--gsx-foreground)] sm:text-6xl lg:text-7xl">{eventConfig.name}</h1>
          <p className="mt-[var(--space-6)] max-w-xl text-lg leading-relaxed text-[var(--gsx-muted-foreground)]">{eventConfig.tagline}</p>
          <div className="mt-[var(--space-8)] flex flex-col gap-[var(--space-3)] sm:flex-row">
            {eventConfig.registrationHref ? <a id="register" href={eventConfig.registrationHref} className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-md)] bg-[var(--gsx-primary)] px-[var(--space-6)] py-[var(--space-3)] font-semibold text-[var(--gsx-primary-foreground)] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:bg-[var(--gsx-primary-hover)] active:bg-[var(--gsx-primary-active)]">Register</a> : <button id="register" type="button" disabled aria-describedby="event-status" className="inline-flex min-h-12 cursor-not-allowed items-center justify-center rounded-[var(--radius-md)] bg-[var(--gsx-primary)] px-[var(--space-6)] py-[var(--space-3)] font-semibold text-[var(--gsx-primary-foreground)] opacity-70">Register</button>}
            {eventConfig.calendarHref ? <a href={eventConfig.calendarHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-md)] border border-[var(--gsx-border-strong)] bg-[var(--gsx-secondary)] px-[var(--space-6)] py-[var(--space-3)] font-semibold text-[var(--gsx-secondary-foreground)] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:bg-[var(--gsx-secondary-hover)]">Add to calendar<span className="sr-only"> (opens in a new tab)</span></a> : <button type="button" disabled aria-describedby="event-status" className="inline-flex min-h-12 cursor-not-allowed items-center justify-center rounded-[var(--radius-md)] border border-[var(--gsx-border-strong)] bg-[var(--gsx-secondary)] px-[var(--space-6)] py-[var(--space-3)] font-semibold text-[var(--gsx-secondary-foreground)] opacity-70">Add to calendar</button>}
          </div>
          <p id="event-status" className="mt-[var(--space-4)] text-sm text-[var(--gsx-muted-foreground)]">Event dates, location, registration, and calendar details are pending confirmation.</p>
        </div>
        <div aria-hidden="true" className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-[var(--radius-lg)] border border-[var(--gsx-border)] bg-[var(--gsx-card)] p-[var(--space-6)] shadow-[var(--gsx-shadow-raised)]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,var(--gsx-secondary-hover),transparent_55%),linear-gradient(145deg,var(--gsx-muted),var(--gsx-card))]" />
          <div className="absolute left-[16%] top-[16%] size-40 rounded-full border border-[var(--gsx-rule)] bg-[var(--gsx-primary)]/15 sm:size-56" />
          <div className="absolute right-[12%] top-[12%] size-32 rounded-full bg-[var(--gsx-primary)]/20 sm:size-44" />
          <div className="absolute bottom-[16%] left-[25%] h-[42%] w-[55%] -skew-x-12 rounded-[var(--radius-md)] border border-[var(--gsx-border)] bg-[var(--gsx-card)]/80 shadow-[var(--gsx-shadow-overlay)]" />
          <div className="absolute bottom-[12%] right-[12%] size-4 rounded-full bg-[var(--gsx-primary)] shadow-[0_0_3rem_var(--gsx-primary)]" />
          <span className="absolute bottom-[var(--space-6)] left-[var(--space-6)] rounded-full border border-[var(--gsx-border)] bg-[var(--gsx-card)] px-[var(--space-4)] py-[var(--space-2)] text-xs font-semibold uppercase tracking-widest text-[var(--gsx-muted-foreground)]">Future, together</span>
        </div>
      </div>
    </section>
  );
}
