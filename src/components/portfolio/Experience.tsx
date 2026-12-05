import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export function Experience() {
  const { t } = useI18n();
  const reduced = usePrefersReducedMotion();

  const items = [
    {
      index: "01",
      title: t("exp.role1.title"),
      company: t("exp.role1.company"),
      period: t("exp.role1.period"),
      body: t("exp.role1.body"),
      tags: ["React", "Next.js", "TypeScript", "Supabase", "PWA"],
    },
    {
      index: "02",
      title: t("exp.role2.title"),
      company: t("exp.role2.company"),
      period: t("exp.role2.period"),
      body: t("exp.role2.body"),
      tags: ["React", "Zustand", "Tailwind CSS", "Recharts", "REST APIs"],
    },
    {
      index: "03",
      title: t("exp.role3.title"),
      company: t("exp.role3.company"),
      period: t("exp.role3.period"),
      body: t("exp.role3.body"),
      tags: ["HTML5", "CSS3", "Sass", "JavaScript", "Responsive UI"],
    },
  ];

  return (
    <section id="experience" className="py-24 bg-muted/25 border-y border-border/50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-mono font-semibold text-primary tracking-widest uppercase">
              {t("exp.kicker")}
            </p>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold tracking-tight">
              {t("exp.title")}
            </h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-sm">{t("exp.subtitle")}</p>
        </div>

        <div className="relative ps-8 sm:ps-10">
          <div className="absolute start-3 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-primary/40 to-transparent" />

          <div className="space-y-6">
            {items.map((item, i) => (
              <motion.div
                key={item.index}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: reduced ? 0 : i * 0.08, duration: 0.45 }}
                className="relative"
              >
                <span className="absolute -start-[29px] sm:-start-[37px] top-6 grid h-6 w-6 place-items-center rounded-full bg-background border-2 border-primary shadow-[var(--shadow-soft)]">
                  <Briefcase className="h-3 w-3 text-primary" />
                </span>

                <div className="rounded-3xl border border-border bg-card p-6 md:p-7 shadow-[var(--shadow-card)] hover:border-primary/40 transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs px-2.5 py-1 rounded-lg bg-primary/10 text-primary font-semibold">
                        {item.index}
                      </span>
                      <h3 className="text-lg md:text-xl font-bold">{item.title}</h3>
                    </div>
                    <span className="font-mono text-xs px-3 py-1 rounded-full border border-border bg-background text-muted-foreground">
                      {item.period}
                    </span>
                  </div>

                  <p className="text-sm font-medium text-primary mt-1.5">{item.company}</p>
                  <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed">
                    {item.body}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-accent text-accent-foreground"
                      >
                        {tag}
                      </span>
                    ))}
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
