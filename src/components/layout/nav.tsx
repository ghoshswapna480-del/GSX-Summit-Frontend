"use client";

// 'use client' — needs useState for the mobile menu and theme toggle.
import { useEffect, useRef, useState } from "react";
import { eventConfig } from "@/config/event";

const links = [
  { href: "#about", label: "About" },
  { href: "#speakers", label: "Speakers" },
  { href: "#schedule", label: "Schedule" },
];

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);

  function toggleTheme() {
    const nextDark = !dark;
    document.documentElement.dataset.theme = nextDark ? "dark" : "light";
    setDark(nextDark);
  }

  useEffect(() => {
    if (!menuOpen) return;
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [menuOpen]);

  return (
    <header className="border-b border-[var(--gsx-border)] bg-[var(--gsx-background)]">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between px-[var(--space-6)] py-[var(--space-4)]">
        <a href="#top" className="flex items-center gap-[var(--space-3)] rounded-[var(--radius-sm)] text-[var(--gsx-foreground)] focus-visible:outline-offset-4">
          <span aria-hidden="true" className="grid size-10 place-items-center rounded-[var(--radius-sm)] bg-[var(--gsx-primary)] text-[var(--gsx-primary-foreground)] font-bold">G</span>
          <span className="text-sm font-bold tracking-wide sm:text-base">GSX <span className="font-normal text-[var(--gsx-muted-foreground)]">INNOVATION SUMMIT</span></span>
        </a>

        <div className="hidden items-center gap-[var(--space-8)] md:flex">
          {links.map((link) => <a key={link.href} href={link.href} className="rounded-[var(--radius-sm)] text-sm font-medium text-[var(--gsx-muted-foreground)] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:text-[var(--gsx-foreground)]">{link.label}</a>)}
          <a href={eventConfig.registrationHref ?? "#register"} className="rounded-[var(--radius-sm)] bg-[var(--gsx-primary)] px-[var(--space-4)] py-[var(--space-2)] text-sm font-semibold text-[var(--gsx-primary-foreground)] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:bg-[var(--gsx-primary-hover)] active:bg-[var(--gsx-primary-active)]">Register</a>
          <button type="button" onClick={toggleTheme} aria-label={`Switch to ${dark ? "light" : "dark"} theme`} className="rounded-[var(--radius-sm)] border border-[var(--gsx-border)] px-[var(--space-3)] py-[var(--space-2)] text-sm text-[var(--gsx-foreground)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--gsx-muted)]">{dark ? "Light" : "Dark"}</button>
        </div>

        <div className="flex items-center gap-[var(--space-2)] md:hidden">
          <button type="button" onClick={toggleTheme} aria-label={`Switch to ${dark ? "light" : "dark"} theme`} className="rounded-[var(--radius-sm)] border border-[var(--gsx-border)] px-[var(--space-3)] py-[var(--space-2)] text-sm text-[var(--gsx-foreground)]">{dark ? "Light" : "Dark"}</button>
          <button ref={menuButtonRef} type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} onClick={() => setMenuOpen((open) => !open)} className="grid size-10 place-items-center rounded-[var(--radius-sm)] border border-[var(--gsx-border)] text-[var(--gsx-foreground)]">
            <span aria-hidden="true" className="text-xl leading-none">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>
      </nav>
      {menuOpen && <div id="mobile-navigation" className="border-t border-[var(--gsx-border)] px-[var(--space-6)] py-[var(--space-4)] md:hidden">
        <div className="mx-auto flex max-w-7xl flex-col gap-[var(--space-2)]">
          {links.map((link) => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="rounded-[var(--radius-sm)] px-[var(--space-3)] py-[var(--space-3)] font-medium text-[var(--gsx-foreground)] hover:bg-[var(--gsx-muted)]">{link.label}</a>)}
          <a href={eventConfig.registrationHref ?? "#register"} onClick={() => setMenuOpen(false)} className="mt-[var(--space-2)] rounded-[var(--radius-sm)] bg-[var(--gsx-primary)] px-[var(--space-4)] py-[var(--space-3)] text-center font-semibold text-[var(--gsx-primary-foreground)]">Register</a>
        </div>
      </div>}
    </header>
  );
}
