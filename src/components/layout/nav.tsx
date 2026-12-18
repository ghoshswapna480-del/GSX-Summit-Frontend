"use client";

// 'use client' — needs state and keyboard handlers for the mobile menu and theme toggle.
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#program", label: "What’s ahead" },
  { href: "#register", label: "Registration" },
];

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  function toggleTheme() {
    const nextDark = !dark;
    document.documentElement.dataset.theme = nextDark ? "dark" : "light";
    setDark(nextDark);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--gsx-border)] bg-[var(--gsx-background)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--gsx-background)]/85">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between px-[var(--space-6)] py-[var(--space-3)]">
        <a href="#top" className="group flex min-h-11 items-center gap-[var(--space-3)] rounded-[var(--radius-sm)] text-[var(--gsx-foreground)] focus-visible:outline-offset-4">
          <span aria-hidden="true" className="grid size-10 place-items-center rounded-full border border-[var(--gsx-primary)] text-sm font-bold tracking-tight text-[var(--gsx-primary-text)] transition-colors duration-[var(--duration-fast)] group-hover:bg-[var(--gsx-primary)] group-hover:text-[var(--gsx-primary-foreground)]">GSX</span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-bold tracking-wide">INNOVATION SUMMIT</span>
            <span className="mt-1 text-xs text-[var(--gsx-muted-foreground)]">2027</span>
          </span>
        </a>

        <div className="hidden items-center gap-[var(--space-8)] md:flex">
          {links.map((link) => <a key={link.href} href={link.href} className="min-h-11 rounded-[var(--radius-sm)] py-[var(--space-3)] text-sm font-medium text-[var(--gsx-muted-foreground)] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:text-[var(--gsx-foreground)] focus-visible:outline-offset-4">{link.label}</a>)}
          <a href="#register" className="inline-flex min-h-11 items-center rounded-[var(--radius-md)] bg-[var(--gsx-primary)] px-[var(--space-5)] text-sm font-semibold text-[var(--gsx-primary-foreground)] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:bg-[var(--gsx-primary-hover)] active:bg-[var(--gsx-primary-active)] focus-visible:outline-offset-4">Register</a>
          <ThemeButton dark={dark} onToggle={toggleTheme} />
        </div>

        <div className="flex items-center gap-[var(--space-2)] md:hidden">
          <ThemeButton dark={dark} onToggle={toggleTheme} />
          <button ref={menuButton} type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} onClick={() => setMenuOpen((open) => !open)} className="grid size-11 place-items-center rounded-[var(--radius-sm)] border border-[var(--gsx-border)] text-[var(--gsx-foreground)] hover:bg-[var(--gsx-muted)] focus-visible:outline-offset-4">
            {menuOpen ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            )}
          </button>
        </div>
      </nav>
      {menuOpen && <div id="mobile-navigation" className="border-t border-[var(--gsx-border)] bg-[var(--gsx-background)] px-[var(--space-6)] py-[var(--space-4)] md:hidden">
        <div className="mx-auto flex max-w-7xl flex-col gap-[var(--space-1)]">
          {links.map((link) => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="min-h-12 rounded-[var(--radius-sm)] px-[var(--space-3)] py-[var(--space-3)] font-medium text-[var(--gsx-foreground)] hover:bg-[var(--gsx-muted)] focus-visible:outline-offset-2">{link.label}</a>)}
          <a href="#register" onClick={() => setMenuOpen(false)} className="mt-[var(--space-2)] inline-flex min-h-12 items-center justify-center rounded-[var(--radius-md)] bg-[var(--gsx-primary)] px-[var(--space-4)] font-semibold text-[var(--gsx-primary-foreground)] hover:bg-[var(--gsx-primary-hover)]">Register</a>
        </div>
      </div>}
    </header>
  );
}

function ThemeButton({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  return (
    <button type="button" onClick={onToggle} aria-label={`Switch to ${dark ? "light" : "dark"} theme`} className="inline-flex min-h-11 items-center gap-[var(--space-2)] rounded-[var(--radius-sm)] px-[var(--space-3)] text-sm font-medium text-[var(--gsx-muted-foreground)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--gsx-muted)] hover:text-[var(--gsx-foreground)] focus-visible:outline-offset-4">
      {dark ? (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4"><circle cx="10" cy="10" r="3.2" stroke="currentColor" strokeWidth="1.5" /><path d="M10 1.8v2M10 16.2v2M18.2 10h-2M3.8 10h-2m14-5.8-1.4 1.4M5.6 14.4l-1.4 1.4m11.6 0-1.4-1.4M5.6 5.6 4.2 4.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4"><path d="M16.6 12.3A6.8 6.8 0 0 1 7.7 3.4a6.8 6.8 0 1 0 8.9 8.9Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      )}
      <span>{dark ? "Light" : "Dark"}</span>
    </button>
  );
}
