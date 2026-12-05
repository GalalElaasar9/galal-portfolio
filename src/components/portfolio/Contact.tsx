import { motion } from "framer-motion";
import { Check, Clock, Copy, Github, Linkedin, Mail, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { useI18n } from "@/lib/i18n";
import { SpotlightCard } from "./SpotlightCard";

const EMAIL = "galalelaasar552002@gmail.com";

const socials = [
  { icon: Github, href: "https://github.com/GalalElaasar9", label: "GitHub", handle: "@GalalElaasar9" },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/galal-elaasar-2b2449258/?skipRedirect=true",
    label: "LinkedIn",
    handle: "Galal Elaasar",
  },
  { icon: Mail, href: `mailto:${EMAIL}`, label: "Email", handle: EMAIL },
];

export function Contact() {
  const { t } = useI18n();
  const reduced = usePrefersReducedMotion();
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      toast.success(t("contact.copied"));
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error(EMAIL);
    }
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    setSending(true);
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setSending(false);
      toast.success(t("contact.success"));
      form.reset();
    }, 500);
  };

  return (
    <section id="contact" className="py-24 bg-muted/25 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono font-semibold text-primary tracking-widest uppercase">
            {t("contact.kicker")}
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold tracking-tight">
            {t("contact.title")}
          </h2>
          <p className="mt-3 text-muted-foreground">{t("contact.subtitle")}</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="p-6 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold">{t("contact.direct")}</h3>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-500">
                  <Clock className="h-3.5 w-3.5" />
                  {t("contact.availability")}
                </span>
              </div>

              <div className="rounded-2xl border border-border bg-background/60 p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs text-muted-foreground">Email</div>
                  <div className="text-sm font-mono font-medium truncate">{EMAIL}</div>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-card hover:border-primary hover:text-primary text-xs font-semibold transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {t("contact.copyEmail")}
                </button>
              </div>

              <div className="space-y-2.5">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-border/80 bg-background/50 px-4 py-3 hover:border-primary/50 hover:text-primary transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="h-9 w-9 rounded-xl bg-primary/10 text-primary grid place-items-center shrink-0">
                        <s.icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold">{s.label}</div>
                        <div className="text-xs text-muted-foreground truncate">{s.handle}</div>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground group-hover:text-primary">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.form
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: reduced ? 0 : 0.08 }}
            onSubmit={onSubmit}
            className="lg:col-span-7 rounded-3xl border border-border bg-card p-6 md:p-8 shadow-[var(--shadow-card)] space-y-4"
          >
            <div className="grid md:grid-cols-2 gap-4">
              <FloatingInput name="name" label={t("contact.name")} required />
              <FloatingInput name="email" type="email" label={t("contact.email")} required />
            </div>
            <FloatingTextarea name="message" label={t("contact.message")} required />
            <button
              type="submit"
              disabled={sending}
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-primary-foreground text-sm font-semibold shadow-[var(--shadow-elegant)] hover:translate-y-[-2px] transition-all disabled:opacity-60 cursor-pointer"
              style={{ background: "var(--gradient-primary)" }}
            >
              {sending ? t("contact.sending") : t("contact.send")}
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function FloatingInput({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="relative block">
      <input
        name={name}
        type={type}
        required={required}
        placeholder=" "
        className="peer w-full rounded-2xl border border-border bg-background px-4 pt-6 pb-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
      />
      <span className="pointer-events-none absolute start-4 top-2 text-[11px] font-medium text-muted-foreground transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-primary">
        {label}
      </span>
    </label>
  );
}

function FloatingTextarea({
  label,
  name,
  required,
}: {
  label: string;
  name: string;
  required?: boolean;
}) {
  return (
    <label className="relative block">
      <textarea
        name={name}
        required={required}
        placeholder=" "
        rows={5}
        className="peer w-full rounded-2xl border border-border bg-background px-4 pt-6 pb-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
      />
      <span className="pointer-events-none absolute start-4 top-2 text-[11px] font-medium text-muted-foreground transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-primary">
        {label}
      </span>
    </label>
  );
}
