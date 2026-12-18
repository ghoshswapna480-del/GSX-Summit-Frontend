// Server Component — assembles the static summit sections around the interactive navigation.
import { Hero } from "@/components/sections/hero";
import { Nav } from "@/components/layout/nav";

const focusAreas = [
  {
    title: "Ideas",
    copy: "Make space for fresh thinking, thoughtful questions, and possibilities still taking shape.",
  },
  {
    title: "People",
    copy: "Bring different perspectives into the same room and see what a conversation can unlock.",
  },
  {
    title: "What comes next",
    copy: "Turn inspiration into momentum, with a community looking forward together.",
  },
];

const updates = ["Speakers", "Program", "Registration"];

export default function HomePage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />

        <section id="about" aria-labelledby="about-title" className="bg-[var(--gsx-card)] text-[var(--gsx-card-foreground)]">
          <div className="mx-auto grid max-w-7xl gap-[var(--space-12)] px-[var(--space-6)] py-[var(--space-20)] md:grid-cols-[0.8fr_1.2fr] md:gap-[var(--space-20)] md:py-[var(--space-32)]">
            <div>
              <p className="mb-[var(--space-4)] text-sm font-semibold text-[var(--gsx-primary-text)]">The summit</p>
              <h2 id="about-title" className="max-w-md text-[var(--font-size-2xl)] font-semibold leading-tight tracking-[-0.04em] sm:text-[var(--font-size-3xl)]">
                Innovation moves when we move together.
              </h2>
            </div>
            <div className="max-w-2xl self-end">
              <p className="text-[var(--font-size-xl)] leading-relaxed text-[var(--gsx-muted-foreground)] sm:text-[var(--font-size-2xl)]">
                GSX Innovation Summit is a place to share ideas, meet new perspectives, and explore what could come next.
              </p>
              <a href="#program" className="mt-[var(--space-8)] inline-flex min-h-11 items-center gap-[var(--space-3)] rounded-[var(--radius-sm)] font-semibold text-[var(--gsx-foreground)] underline decoration-[var(--gsx-primary)] decoration-2 underline-offset-8 focus-visible:outline-offset-4">
                Explore what’s ahead
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-5"><path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
            </div>
          </div>
        </section>

        <section aria-label="What the summit is about" className="bg-[var(--gsx-background)]">
          <div className="mx-auto max-w-7xl px-[var(--space-6)] py-[var(--space-20)] md:py-[var(--space-24)]">
            <div className="mb-[var(--space-12)] max-w-xl">
              <p className="mb-[var(--space-4)] text-sm font-semibold text-[var(--gsx-primary-text)]">A shared starting point</p>
              <h2 className="text-[var(--font-size-2xl)] font-semibold leading-tight tracking-[-0.035em] sm:text-[var(--font-size-3xl)]">Curiosity is where progress begins.</h2>
            </div>
            <div className="grid border-y border-[var(--gsx-rule-quiet)] sm:grid-cols-3">
              {focusAreas.map((item, index) => (
                <article key={item.title} className={`py-[var(--space-8)] sm:py-[var(--space-10)] ${index > 0 ? "border-t border-[var(--gsx-rule-quiet)] sm:border-l sm:border-t-0 sm:pl-[var(--space-8)]" : "sm:pr-[var(--space-8)]"} ${index === 1 ? "sm:px-[var(--space-8)]" : ""} ${index === 2 ? "sm:pl-[var(--space-8)]" : ""}`}>
                  <span aria-hidden="true" className="mb-[var(--space-8)] block h-[3px] w-10 bg-[var(--gsx-primary)]" />
                  <h3 className="mb-[var(--space-3)] text-[var(--font-size-xl)] font-semibold tracking-tight">{item.title}</h3>
                  <p className="max-w-sm leading-relaxed text-[var(--gsx-muted-foreground)]">{item.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="program" aria-labelledby="program-title" className="bg-[var(--gsx-muted)]">
          <div className="mx-auto grid max-w-7xl gap-[var(--space-12)] px-[var(--space-6)] py-[var(--space-20)] md:grid-cols-[1fr_1fr] md:gap-[var(--space-20)] md:py-[var(--space-24)]">
            <div>
              <p className="mb-[var(--space-4)] text-sm font-semibold text-[var(--gsx-primary-text)]">The next chapter</p>
              <h2 id="program-title" className="max-w-lg text-[var(--font-size-2xl)] font-semibold leading-tight tracking-[-0.04em] sm:text-[var(--font-size-3xl)]">The details are taking shape.</h2>
              <p className="mt-[var(--space-6)] max-w-lg text-[var(--font-size-lg)] leading-relaxed text-[var(--gsx-muted-foreground)]">
                We’re preparing the summit information now. Check back here for confirmed speakers, the program, and registration details.
              </p>
            </div>
            <div className="self-center border-t border-[var(--gsx-rule-quiet)]">
              {updates.map((item) => (
                <div key={item} className="flex min-h-16 items-center justify-between gap-[var(--space-4)] border-b border-[var(--gsx-rule-quiet)] py-[var(--space-4)]">
                  <span className="text-lg font-medium">{item}</span>
                  <span className="rounded-full border border-[var(--gsx-border-strong)] px-[var(--space-3)] py-[var(--space-1)] text-sm text-[var(--gsx-muted-foreground)]">Coming soon</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="register" aria-labelledby="register-title" className="bg-[var(--gsx-primary)] text-[var(--gsx-primary-foreground)]">
          <div className="mx-auto flex max-w-7xl flex-col gap-[var(--space-8)] px-[var(--space-6)] py-[var(--space-16)] sm:flex-row sm:items-end sm:justify-between md:py-[var(--space-20)]">
            <div className="max-w-2xl">
              <p className="mb-[var(--space-3)] text-sm font-semibold">GSX Innovation Summit 2027</p>
              <h2 id="register-title" className="text-[var(--font-size-2xl)] font-semibold leading-tight tracking-[-0.04em] sm:text-[var(--font-size-3xl)]">Be part of what’s next.</h2>
            </div>
            <p className="max-w-sm text-base leading-relaxed text-[var(--gsx-primary-foreground)]/85">Registration information will be shared when it is confirmed.</p>
          </div>
        </section>
      </main>
      <footer className="bg-[var(--gsx-background)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-[var(--space-3)] px-[var(--space-6)] py-[var(--space-8)] text-sm text-[var(--gsx-muted-foreground)] sm:flex-row sm:items-center sm:justify-between">
          <span className="font-semibold text-[var(--gsx-foreground)]">GSX Innovation Summit 2027</span>
          <a href="#top" className="min-h-11 rounded-[var(--radius-sm)] py-[var(--space-3)] underline underline-offset-4 focus-visible:outline-offset-4">Back to top</a>
        </div>
      </footer>
    </>
  );
}
