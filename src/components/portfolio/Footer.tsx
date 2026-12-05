import { ArrowUp } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="py-10 border-t border-border/70 bg-background">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2.5">
          <span
            className="h-7 w-7 rounded-lg grid place-items-center text-[10px] font-extrabold text-primary-foreground"
            style={{ background: "var(--gradient-primary)" }}
          >
            GE
          </span>
          <p>
            © {new Date().getFullYear()} {t("hero.name")}. {t("footer.rights")}
          </p>
        </div>

        <div className="flex items-center gap-5">
          <span className="hidden md:inline">{t("footer.tagline")}</span>
          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border bg-card hover:border-primary/60 hover:text-primary transition-colors text-xs font-semibold"
          >
            {t("footer.top")}
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
