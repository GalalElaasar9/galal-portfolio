import { Sparkles } from "lucide-react";

const items = [
  "React 19",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "Supabase Realtime",
  "Firebase Auth",
  "WebSockets",
  "Recharts",
  "Zustand",
  "PWA Offline-First",
  "Bilingual RTL / LTR",
];

export function TechMarquee() {
  return (
    <div
      aria-hidden
      dir="ltr"
      className="relative py-5 border-y border-border/60 bg-card/40 backdrop-blur-sm overflow-hidden select-none"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-32 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-32 bg-gradient-to-l from-background to-transparent z-10" />

      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-8 px-4">
            {items.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="inline-flex items-center gap-2.5 font-mono text-xs sm:text-sm font-medium text-muted-foreground whitespace-nowrap"
              >
                <Sparkles className="h-3.5 w-3.5 text-primary/70 shrink-0" />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
