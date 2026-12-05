import { motion } from "framer-motion";
import { Code2, Gauge, Layers, Sparkles } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { useI18n } from "@/lib/i18n";

export function Services() {
  const { t } = useI18n();
  const reduced = usePrefersReducedMotion();

  const services = [
    {
      index: "01",
      icon: Code2,
      title: t("svc.web.title"),
      body: t("svc.web.body"),
      tags: ["React", "Next.js", "TypeScript"],
    },
    {
      index: "02",
      icon: Layers,
      title: t("svc.ui.title"),
      body: t("svc.ui.body"),
      tags: ["Tailwind CSS", "Design Systems", "RTL"],
    },
    {
      index: "03",
      icon: Sparkles,
      title: t("svc.motion.title"),
      body: t("svc.motion.body"),
      tags: ["Framer Motion", "Micro-interactions"],
    },
    {
      index: "04",
      icon: Gauge,
      title: t("svc.perf.title"),
      body: t("svc.perf.body"),
      tags: ["Lighthouse 95+", "PWA", "Caching"],
    },
  ];

  return (
    <section id="services" className="py-24 bg-muted/25 border-y border-border/50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-mono font-semibold text-primary tracking-widest uppercase">
              {t("svc.kicker")}
            </p>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold tracking-tight">
              {t("svc.title")}
            </h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-sm">{t("svc.subtitle")}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.index}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: reduced ? 0 : i * 0.07, duration: 0.45 }}
              whileHover={reduced ? undefined : { y: -6 }}
              className="group relative rounded-3xl border border-border bg-card p-6 overflow-hidden shadow-[var(--shadow-card)] hover:border-primary/45 transition-all flex flex-col justify-between"
            >
              <div
                aria-hidden
                className="absolute -top-20 -end-20 h-40 w-40 rounded-full opacity-0 group-hover:opacity-45 transition-opacity blur-3xl pointer-events-none"
                style={{ background: "var(--gradient-primary)" }}
              />
              <div className="relative">
                <div className="flex items-center justify-between mb-5">
                  <div className="h-11 w-11 grid place-items-center rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground font-semibold">
                    {s.index}
                  </span>
                </div>
                <h3 className="text-lg font-bold tracking-tight">{s.title}</h3>
                <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">{s.body}</p>
              </div>

              <div className="relative mt-6 pt-4 border-t border-border/60 flex flex-wrap gap-1.5">
                {s.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-accent text-accent-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
