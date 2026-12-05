import { motion } from "framer-motion";
import { Cloud, Cpu, Database, Palette } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { useI18n } from "@/lib/i18n";
import { SpotlightCard } from "./SpotlightCard";

export function Skills() {
  const { t, lang } = useI18n();
  const reduced = usePrefersReducedMotion();

  const groups = [
    {
      icon: Cpu,
      titleEn: "Core & Frameworks",
      titleAr: "الأساسيات وأطر العمل",
      items: [
        { name: "React.js", level: 92 },
        { name: "Next.js", level: 84 },
        { name: "TypeScript", level: 88 },
        { name: "JavaScript (ES6+)", level: 92 },
        { name: "HTML5 & Semantic Web", level: 96 },
      ],
    },
    {
      icon: Palette,
      titleEn: "Styling, UI & Motion",
      titleAr: "التصميم والحركة والواجهات",
      items: [
        { name: "Tailwind CSS", level: 95 },
        { name: "CSS3 & Sass / SCSS", level: 94 },
        { name: "Framer Motion", level: 88 },
        { name: "MUI & Radix / shadcn", level: 85 },
        { name: "Bootstrap", level: 90 },
      ],
    },
    {
      icon: Database,
      titleEn: "State, Data & Analytics",
      titleAr: "إدارة الحالة والبيانات",
      items: [
        { name: "Zustand & Context API", level: 90 },
        { name: "Redux Toolkit", level: 84 },
        { name: "React Query & Axios", level: 88 },
        { name: "Recharts & XLSX Export", level: 88 },
      ],
    },
    {
      icon: Cloud,
      titleEn: "Cloud, Real-Time & PWA",
      titleAr: "السحابة والتزامن و PWA",
      items: [
        { name: "Firebase & Firestore", level: 88 },
        { name: "Supabase Realtime", level: 86 },
        { name: "Express & WebSockets", level: 82 },
        { name: "Clerk & Hygraph CMS", level: 82 },
        { name: "PWA & Git / GitHub", level: 90 },
      ],
    },
  ];

  const allTools = [
    "React 19",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "Framer Motion",
    "Zustand",
    "Redux Toolkit",
    "React Query",
    "Axios",
    "Recharts",
    "XLSX",
    "Firebase",
    "Supabase",
    "Express",
    "WebSockets",
    "Clerk",
    "Hygraph CMS",
    "PWA",
    "Sass",
    "MUI",
    "Bootstrap",
    "Git & GitHub",
  ];

  return (
    <section id="skills" className="py-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-mono font-semibold text-primary tracking-widest uppercase">
              {t("skills.kicker")}
            </p>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold tracking-tight">
              {t("skills.title")}
            </h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-sm">{t("skills.subtitle")}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {groups.map((g, gi) => (
            <motion.div
              key={g.titleEn}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: reduced ? 0 : gi * 0.06, duration: 0.45 }}
            >
              <SpotlightCard className="p-6 md:p-7 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary grid place-items-center">
                    <g.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold">
                    {lang === "ar" ? g.titleAr : g.titleEn}
                  </h3>
                </div>

                <div className="space-y-4">
                  {g.items.map((s, si) => (
                    <div key={s.name}>
                      <div className="flex justify-between text-xs sm:text-sm mb-1.5">
                        <span className="font-medium text-foreground">{s.name}</span>
                        <span className="font-mono text-muted-foreground">{s.level}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          initial={reduced ? { width: `${s.level}%` } : { width: 0 }}
                          whileInView={{ width: `${s.level}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: reduced ? 0 : 0.9,
                            ease: "easeOut",
                            delay: reduced ? 0 : si * 0.05,
                          }}
                          className="h-full rounded-full"
                          style={{ background: "var(--gradient-primary)" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {allTools.map((tool, i) => (
            <motion.span
              key={tool}
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: reduced ? 0 : i * 0.02 }}
              whileHover={reduced ? undefined : { y: -2 }}
              className="font-mono text-xs px-3.5 py-1.5 rounded-full border border-border bg-card hover:border-primary/60 hover:text-primary transition-colors cursor-default"
            >
              {tool}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
