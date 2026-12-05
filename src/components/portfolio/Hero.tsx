import { motion } from "framer-motion";
import { ArrowRight, Code2, Download, Github, Layers3, Linkedin, Mail, MapPin, Sparkles, Zap } from "lucide-react";
import avatar from "@/assets/galal-avatar.jpg";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { useI18n } from "@/lib/i18n";

const heroStack = ["React 19", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "PWA"];

const socials = [
  { icon: Github, href: "https://github.com/GalalElaasar9", label: "GitHub" },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/galal-elaasar-2b2449258/?skipRedirect=true",
    label: "LinkedIn",
  },
  { icon: Mail, href: "mailto:galalelaasar552002@gmail.com", label: "Email" },
];

export function Hero() {
  const { t, lang } = useI18n();
  const reduced = usePrefersReducedMotion();

  const metrics = [
    { value: "3+", label: t("hero.stat.exp") },
    { value: "17+", label: t("hero.stat.apps") },
    { value: "95+", label: t("hero.stat.perf") },
  ];

  return (
    <section id="hero" className="relative pt-28 pb-20 md:pt-36 md:pb-24 overflow-hidden">
      {/* Background architectural grid + layered glowing orbs */}
      <div className="absolute inset-0 bg-grid-pattern opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)] pointer-events-none" />
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 start-1/4 h-72 w-72 rounded-full blur-[120px] opacity-25"
        style={{ background: "var(--primary)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 end-1/6 h-72 w-72 rounded-full blur-[120px] opacity-20"
        style={{ background: "var(--primary-glow)" }}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 grid lg:grid-cols-12 gap-12 lg:gap-12 items-center relative">
        {/* Left Column */}
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0.15 : 0.65, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2.5 text-xs font-medium px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/8 text-primary mb-6 shadow-[var(--shadow-soft)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            {t("hero.badge")}
          </div>

          <p className="text-sm sm:text-base font-medium text-muted-foreground mb-2">
            {t("hero.greeting")}{" "}
            <span className="text-foreground font-bold">{t("hero.name")}</span>
          </p>

          <h1 className="text-4xl sm:text-5xl xl:text-[3.6rem] font-extrabold tracking-tight leading-[1.08]">
            <span className="text-gradient">{t("hero.headline")}</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-foreground/85 font-medium max-w-2xl">
            {t("hero.tagline")}
          </p>
          <p className="mt-2.5 text-sm sm:text-base text-muted-foreground max-w-xl leading-relaxed">
            {t("hero.sub")}
          </p>

          {/* Stack Badges */}
          <div className="mt-6 flex flex-wrap gap-2">
            {heroStack.map((item) => (
              <span
                key={item}
                className="font-mono text-xs px-3 py-1 rounded-lg border border-border/80 bg-card/70 text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Primary Actions */}
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduced ? 0 : 0.2, duration: 0.5 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-primary-foreground text-sm font-semibold shadow-[var(--shadow-elegant)] hover:translate-y-[-2px] transition-all"
              style={{ background: "var(--gradient-primary)" }}
            >
              {t("hero.cta.projects")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-border bg-card/80 hover:border-primary/60 hover:text-primary transition-colors text-sm font-semibold"
            >
              <Mail className="h-4 w-4" />
              {t("hero.cta.contact")}
            </a>
            <a
              href="https://drive.google.com/file/d/14sgLvbqWxBUhvzdMMXNNuzaazqHqKTaf/view?usp=sharing"
              download
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-primary/30 bg-primary/5 hover:bg-primary/10 text-primary text-sm font-semibold transition-colors"
            >
              <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              {t("hero.cta.cv")}
            </a>
          </motion.div>

          {/* Quick Socials */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/70 bg-card/50 text-xs font-medium text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
              >
                <s.icon className="h-3.5 w-3.5" />
                {s.label}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Architectural Developer Showcase Card */}
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: reduced ? 0.15 : 0.75, ease: "easeOut" }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-md">
            {/* Ambient halo */}
            <div
              aria-hidden
              className="absolute -inset-6 rounded-[2.5rem] opacity-40 blur-3xl pointer-events-none"
              style={{ background: "var(--gradient-primary)" }}
            />

            {/* Floating side pill 1 */}
            <div className="hidden sm:flex absolute -top-4 -start-5 z-20 items-center gap-2 rounded-2xl glass-surface border border-border/80 px-3.5 py-2 shadow-[var(--shadow-card)] animate-float">
              <Zap className="h-4 w-4 text-amber-400" />
              <span className="text-xs font-semibold">
                {lang === "ar" ? "أداء فائق 95+" : "95+ Performance"}
              </span>
            </div>

            {/* Floating side pill 2 */}
            <div className="hidden sm:flex absolute top-1/2 -end-6 z-20 items-center gap-2 rounded-2xl glass-surface border border-border/80 px-3.5 py-2 shadow-[var(--shadow-card)]">
              <Layers3 className="h-4 w-4 text-primary" />
              <span className="text-xs font-mono font-semibold">RTL · PWA</span>
            </div>

            <div className="relative rounded-3xl border border-border/80 bg-card/90 backdrop-blur-xl p-5 shadow-[var(--shadow-elegant)]">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-border/70">
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  <span>{t("hero.card.status")}</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground">
                  <MapPin className="h-3 w-3 text-primary" />
                  {t("hero.card.location")}
                </span>
              </div>

              <div className="relative aspect-[4/4.1] rounded-2xl overflow-hidden bg-muted border border-border/60">
                <img
                  src={avatar}
                  alt="Galal Elaasar - Front-End Developer"
                  width={1024}
                  height={1024}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/15 to-transparent" />

                <div className="absolute inset-x-3 bottom-3 rounded-xl glass-surface border border-border/70 px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-foreground">{t("hero.name")}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                      <Code2 className="h-3.5 w-3.5 text-primary" />
                      {t("hero.role")}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-full bg-primary/15 text-primary border border-primary/25">
                    <Sparkles className="h-3 w-3" />
                    React / Next
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-border/70 bg-background/60 px-3 py-2.5 text-center"
                  >
                    <div className="text-lg font-extrabold text-gradient tabular-nums">
                      {m.value}
                    </div>
                    <div className="text-[11px] text-muted-foreground leading-tight mt-0.5">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
