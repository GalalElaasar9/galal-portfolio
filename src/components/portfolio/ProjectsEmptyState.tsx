import { motion } from "framer-motion";
import { RotateCcw, SearchX } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { useI18n } from "@/lib/i18n";

type Suggestion = { value: string; label: string; count: number };

type Props = {
  suggestions: Suggestion[];
  hasSearch?: boolean;
  onResetSearch?: () => void;
  onPick: (value: string) => void;
};

export function ProjectsEmptyState({ suggestions, hasSearch, onResetSearch, onPick }: Props) {
  const { lang } = useI18n();
  const reduced = usePrefersReducedMotion();

  const title = hasSearch
    ? lang === "ar"
      ? "لا توجد نتائج مطابقة لبحثك"
      : "No matching projects found"
    : lang === "ar"
      ? "لا توجد مشاريع هنا بعد"
      : "No projects in this category yet";

  const subtitle = hasSearch
    ? lang === "ar"
      ? "جرّب البحث بكلمة أخرى أو تصفح الفئات المتاحة."
      : "Try a different keyword or browse one of the active categories."
    : lang === "ar"
      ? "جرّب فئة أخرى — مشاريع Next.js جديدة قادمة قريبًا!"
      : "Try another category — new Next.js builds are on the way!";

  const tryLabel = lang === "ar" ? "جرّب:" : "Try:";

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0.15 : 0.4, ease: "easeOut" }}
      className="col-span-full"
    >
      <div className="rounded-3xl border border-dashed border-border bg-card/50 p-10 md:p-14 text-center">
        <motion.div
          initial={reduced ? { scale: 1 } : { scale: 0.7, rotate: -8 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.05 }}
          className="mx-auto h-16 w-16 grid place-items-center rounded-2xl bg-primary/10 text-primary mb-5"
        >
          <SearchX className="h-7 w-7" />
        </motion.div>
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">{subtitle}</p>

        <div className="mt-6 flex flex-wrap justify-center items-center gap-2">
          {hasSearch && onResetSearch && (
            <button
              type="button"
              onClick={onResetSearch}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-medium cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {lang === "ar" ? "مسح البحث" : "Reset search"}
            </button>
          )}
          {suggestions.length > 0 && (
            <>
              <span className="text-xs uppercase tracking-wider text-muted-foreground ms-1">
                {tryLabel}
              </span>
              {suggestions.map((s) => (
                <button
                  type="button"
                  key={s.value}
                  onClick={() => onPick(s.value)}
                  className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border bg-background hover:border-primary hover:text-primary transition-colors text-sm cursor-pointer"
                >
                  {s.label}
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                    {s.count}
                  </span>
                </button>
              ))}
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}
