import { motion } from "framer-motion";
import { Blocks, Globe2, Sparkles, Wifi } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export function About() {
  const { t } = useI18n();
  const reduced = usePrefersReducedMotion();

  const stats = [
    { label: t("about.stat.years"), value: "3+" },
    { label: t("about.stat.projects"), value: "17+" },
    { label: t("about.stat.clients"), value: "15+" },
    { label: t("about.stat.stack"), value: "EN / AR" },
  ];

  const pillars = [
    {
      icon: Blocks,
      title: t("about.pillar1.title"),
      desc: t("about.pillar1.desc"),
    },
    {
      icon: Wifi,
      title: t("about.pillar2.title"),
      desc: t("about.pillar2.desc"),
    },
    {
      icon: Sparkles,
      title: t("about.pillar3.title"),
      desc: t("about.pillar3.desc"),
    },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono font-semibold text-primary tracking-widest uppercase">
            {t("about.kicker")}
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold tracking-tight">
            {t("about.title")}
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid lg:grid-cols-12 gap-5">
          {/* Narrative Card */}
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 rounded-3xl border border-border bg-card p-7 md:p-8 shadow-[var(--shadow-card)] flex flex-col justify-between relative overflow-hidden"
          >
            <div
              aria-hidden
              className="absolute -top-24 -end-24 h-56 w-56 rounded-full opacity-20 blur-3xl pointer-events-none"
              style={{ background: "var(--gradient-primary)" }}
            />
            <div className="relative">
              <div className="inline-flex items-center gap-2 text-xs font-mono px-3 py-1 rounded-full bg-accent text-accent-foreground mb-5">
                <Globe2 className="h-3.5 w-3.5" />
                React · Next.js · TypeScript
              </div>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                {t("about.body")}
              </p>
            </div>

            <div className="relative mt-8 pt-6 border-t border-border/70 grid sm:grid-cols-3 gap-4">
              {pillars.map((p) => (
                <div key={p.title} className="space-y-1.5">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary grid place-items-center">
                    <p.icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-semibold">{p.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Stats Bento Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: reduced ? 0 : i * 0.06, duration: 0.4 }}
                whileHover={reduced ? undefined : { y: -4 }}
                className="rounded-3xl border border-border bg-card p-6 flex flex-col justify-between shadow-[var(--shadow-card)] hover:border-primary/40 transition-colors"
              >
                <span className="font-mono text-[11px] text-muted-foreground">
                  0{i + 1}
                </span>
                <div className="mt-4">
                  <div className="text-3xl md:text-4xl font-extrabold text-gradient tracking-tight">
                    {s.value}
                  </div>
                  <div className="mt-1.5 text-xs sm:text-sm text-muted-foreground font-medium">
                    {s.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
