import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Languages, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTheme } from "@/hooks/use-theme";
import { useI18n } from "@/lib/i18n";

const sectionIds = ["about", "experience", "projects", "services", "skills", "contact"] as const;

export function Navbar() {
  const { theme, toggle } = useTheme();
  const { t, lang, toggle: toggleLang } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const links = [
    { href: "#about", label: t("nav.about") },
    { href: "#experience", label: t("nav.experience") },
    { href: "#projects", label: t("nav.projects") },
    { href: "#services", label: t("nav.services") },
    { href: "#skills", label: t("nav.skills") },
    { href: "#contact", label: t("nav.contact") },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        aria-label="Primary Navigation"
        className={`pointer-events-auto max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? "glass-surface border border-border/80 shadow-[var(--shadow-card)] px-4 sm:px-5 h-14"
            : "bg-transparent border border-transparent px-2 h-16"
        } flex items-center justify-between gap-4`}
      >
        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 font-bold tracking-tight group shrink-0"
        >
          <span
            className="h-9 w-9 rounded-xl grid place-items-center text-xs font-extrabold text-primary-foreground shadow-[var(--shadow-soft)] transition-transform group-hover:scale-105"
            style={{ background: "var(--gradient-primary)" }}
          >
            GE
          </span>
          <span className="text-sm sm:text-base font-bold text-foreground">
            {t("hero.name")}
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-1 text-sm text-muted-foreground">
          {links.map((l) => {
            const isActive = activeSection === l.href;
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`relative px-3.5 py-1.5 rounded-full transition-colors ${
                    isActive
                      ? "text-foreground font-semibold"
                      : "hover:text-foreground hover:bg-muted/60"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-primary/12 border border-primary/25 -z-10"
                    />
                  )}
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language"
            className="h-9 px-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 hover:border-primary/60 hover:text-primary transition-colors text-xs font-semibold cursor-pointer"
          >
            <Languages className="h-3.5 w-3.5" />
            {lang === "en" ? "AR" : "EN"}
          </button>

          <button
            type="button"
            onClick={toggle}
            aria-label="Toggle theme"
            className="h-9 w-9 grid place-items-center rounded-full border border-border bg-card/70 hover:border-primary/60 hover:text-primary transition-colors cursor-pointer"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-primary text-primary-foreground text-xs font-semibold shadow-[var(--shadow-soft)] hover:opacity-95 transition-opacity"
          >
            {t("nav.hire")}
            <ArrowUpRight className="h-3.5 w-3.5 rtl:rotate-[-90deg]" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden h-9 w-9 grid place-items-center rounded-full border border-border bg-card/70 hover:border-primary/60 hover:text-primary transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto lg:hidden max-w-7xl mx-auto mt-2 rounded-2xl border border-border glass-surface p-4 shadow-[var(--shadow-elegant)]"
          >
            <ul className="grid grid-cols-2 gap-1.5">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      activeSection === l.href
                        ? "bg-primary/12 text-primary font-semibold"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/70"
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 w-full inline-flex items-center justify-center gap-1.5 h-10 rounded-xl bg-primary text-primary-foreground text-sm font-semibold"
            >
              {t("nav.hire")}
              <ArrowUpRight className="h-4 w-4 rtl:rotate-[-90deg]" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
