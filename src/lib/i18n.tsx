import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "en" | "ar";

type Dict = Record<string, { en: string; ar: string }>;

const dict: Dict = {
  // Nav
  "nav.about": { en: "About", ar: "نبذة" },
  "nav.experience": { en: "Experience", ar: "الخبرات" },
  "nav.projects": { en: "Projects", ar: "المشاريع" },
  "nav.services": { en: "Services", ar: "الخدمات" },
  "nav.skills": { en: "Skills", ar: "المهارات" },
  "nav.contact": { en: "Contact", ar: "تواصل" },
  "nav.hire": { en: "Let's Talk", ar: "تواصل الآن" },

  // Hero
  "hero.name": { en: "Galal Elaasar", ar: "جلال الأعصر" },
  "hero.role": { en: "Front-End Engineer", ar: "مهندس واجهات أمامية" },
  "hero.badge": { en: "Available for freelance & full-time roles", ar: "متاح للعمل الحر والفرص الجديدة" },
  "hero.greeting": { en: "Hi, I'm", ar: "مرحبًا، أنا" },
  "hero.headline": {
    en: "Crafting fast, bold interfaces that feel effortless.",
    ar: "أصمّم واجهات ويب سريعة وجريئة بتجربة استخدام لا تُنسى.",
  },
  "hero.tagline": {
    en: "Front-End Developer specializing in React, Next.js, TypeScript, and real-time PWA & POS web apps.",
    ar: "مطوّر واجهات أمامية متخصص في React و Next.js و TypeScript وبناء الأنظمة المالية وتطبيقات الويب التفاعلية.",
  },
  "hero.sub": {
    en: "Focused on clean component architecture, bilingual RTL/LTR craftsmanship, Lighthouse performance, and purposeful motion.",
    ar: "أركّز على معمارية المكوّنات النظيفة، دعم العربية والـ RTL باحترافية، الأداء العالي، والحركة السلسة.",
  },
  "hero.cta.projects": { en: "Explore Projects", ar: "استكشف المشاريع" },
  "hero.cta.contact": { en: "Start a Project", ar: "ابدأ مشروعك" },
  "hero.cta.cv": { en: "Download CV", ar: "السيرة الذاتية" },
  "hero.card.status": { en: "Shipping Production UI", ar: "بناء منتجات حقيقية" },
  "hero.card.location": { en: "Egypt · Remote", ar: "مصر · عن بُعد" },
  "hero.stat.exp": { en: "Years Exp.", ar: "سنوات خبرة" },
  "hero.stat.apps": { en: "Live Apps", ar: "تطبيق منشور" },
  "hero.stat.perf": { en: "Lighthouse", ar: "أداء Lighthouse" },

  // About
  "about.kicker": { en: "About Me", ar: "نبذة عني" },
  "about.title": {
    en: "Engineering clarity, speed, and polish into every screen.",
    ar: "أحوّل الأنظمة المعقدة إلى واجهات واضحة وسريعة ومتقنة.",
  },
  "about.body": {
    en: "I'm a Front-End Developer specializing in the React ecosystem. From real-time Vodafone Cash & POS management systems and cloud income trackers to healthcare platforms, I obsess over clean state architecture, accessible semantics, bilingual RTL precision, and fluid micro-interactions.",
    ar: "مطوّر واجهات أمامية متخصص في منظومة React. من منظومات إدارة فودافون كاش ونقاط البيع وتطبيقات تتبع الدخل السحابية إلى المنصات الطبية، أهتم بأدق تفاصيل إدارة الحالة، إمكانية الوصول، دقة التصميم باللغتين العربية والإنجليزية، والحركات التفاعلية السلسة.",
  },
  "about.stat.years": { en: "Years coding", ar: "سنوات خبرة" },
  "about.stat.projects": { en: "Projects shipped", ar: "مشروع منجز" },
  "about.stat.clients": { en: "Happy clients", ar: "عميل سعيد" },
  "about.stat.stack": { en: "Bilingual RTL/LTR", ar: "دعم عربي / إنجليزي" },
  "about.pillar1.title": { en: "Component Architecture", ar: "معمارية مكوّنات نظيفة" },
  "about.pillar1.desc": {
    en: "Typed, modular UI systems built to scale cleanly.",
    ar: "أنظمة واجهات معيارية بـ TypeScript قابلة للتوسع.",
  },
  "about.pillar2.title": { en: "Real-Time & Offline PWA", ar: "تزامن فوري وتطبيقات PWA" },
  "about.pillar2.desc": {
    en: "Supabase/Firebase sync, WebSockets & installable apps.",
    ar: "مزامنة سحابية لحظية وتجربة تثبيت تعمل حتى بدون اتصال.",
  },
  "about.pillar3.title": { en: "Motion & Craft", ar: "حركة مدروسة وتفاصيل دقيقة" },
  "about.pillar3.desc": {
    en: "Reduced-motion aware transitions at 60fps.",
    ar: "تفاعلات سلسة تحترم إعدادات الحركة وتعمل بـ 60 إطار.",
  },

  // Experience
  "exp.kicker": { en: "Experience", ar: "الخبرات" },
  "exp.title": { en: "My professional journey", ar: "رحلتي المهنية" },
  "exp.subtitle": {
    en: "Progressive growth from foundational web craft to full production React ecosystems.",
    ar: "تطوّر مستمر من أساسيات الويب إلى بناء أنظمة React إنتاجية متكاملة.",
  },
  "exp.role1.title": { en: "Senior Front-End Developer", ar: "مطوّر واجهات أمامية أول" },
  "exp.role1.company": { en: "Freelance · Remote", ar: "عمل حر · عن بُعد" },
  "exp.role1.period": { en: "2024 — Present", ar: "2024 — حتى الآن" },
  "exp.role1.body": {
    en: "Architecting and shipping production React & Next.js products — including real-time cash & POS systems (Elaasar Cash), cloud finance PWAs (Raseedi), and healthcare platforms.",
    ar: "تصميم وإطلاق منتجات React و Next.js إنتاجية — تشمل منظومات الكاش والمبيعات (الأعصر كاش)، وتطبيقات الدخل السحابية (رصيدي)، والمنصات الطبية.",
  },
  "exp.role2.title": { en: "Front-End Developer", ar: "مطوّر واجهات أمامية" },
  "exp.role2.company": { en: "Product & Studio Projects", ar: "مشاريع منتجات واستوديوهات" },
  "exp.role2.period": { en: "2022 — 2024", ar: "2022 — 2024" },
  "exp.role2.body": {
    en: "Built analytics dashboards, interactive Kanban workflows, API-driven apps, and reusable Tailwind/MUI component libraries.",
    ar: "بناء لوحات تحكم تحليلية، تطبيقات إدارة مهام، منصات مرتبطة بـ APIs، ومكتبات مكوّنات قابلة لإعادة الاستخدام.",
  },
  "exp.role3.title": { en: "Junior Web Developer", ar: "مطوّر ويب" },
  "exp.role3.company": { en: "Web Foundations & Templates", ar: "تأسيس وبناء واجهات الويب" },
  "exp.role3.period": { en: "2021 — 2022", ar: "2021 — 2022" },
  "exp.role3.body": {
    en: "Mastered semantic HTML5, modern CSS/Sass layouts, responsive design systems, and interactive vanilla JavaScript before transitioning to React.",
    ar: "إتقان أساسيات HTML5 و CSS3 و Sass والتصميم المتجاوب وJavaScript قبل التخصص الكامل في React.",
  },

  // Services
  "svc.kicker": { en: "Services", ar: "الخدمات" },
  "svc.title": { en: "What I build for teams & founders", ar: "ما أقدمه للشركات وأصحاب المشاريع" },
  "svc.subtitle": {
    en: "End-to-end front-end execution tailored for speed, clarity, and conversion.",
    ar: "تنفيذ متكامل للواجهات الأمامية يجمع بين السرعة والوضوح والجاذبية البصرية.",
  },
  "svc.web.title": { en: "Production Web & POS Apps", ar: "تطبيقات الويب والأنظمة الإدارية" },
  "svc.web.body": {
    en: "Full React & Next.js applications with role-based permissions, real-time sync, dashboards, and clean state architecture.",
    ar: "تطبيقات React و Next.js متكاملة تشمل الصلاحيات، المزامنة الفورية، لوحات التحكم، وإدارة الحالة.",
  },
  "svc.ui.title": { en: "UI Systems & RTL", ar: "هندسة الواجهات و RTL" },
  "svc.ui.body": {
    en: "Scalable Tailwind CSS design systems, reusable primitives, and native-grade Arabic/English bilingual layouts.",
    ar: "أنظمة تصميم متكاملة بـ Tailwind CSS، مكوّنات مرنة، ودعم احترافي للغتين العربية والإنجليزية.",
  },
  "svc.motion.title": { en: "Motion & Interaction", ar: "الحركة والتفاعل" },
  "svc.motion.body": {
    en: "Tactile, GPU-friendly animations and transitions powered by Framer Motion that guide attention without clutter.",
    ar: "تفاعلات وحركات مدروسة بـ Framer Motion تضيف حيوية وأناقة للواجهة دون التأثير على الأداء.",
  },
  "svc.perf.title": { en: "Performance & PWA", ar: "الأداء وتطبيقات PWA" },
  "svc.perf.body": {
    en: "Lighthouse 95+ optimization, Excel/receipt workflows, offline-ready service workers, and installable web apps.",
    ar: "تحسين الأداء (+95 في Lighthouse)، تقارير وتصدير Excel، ودعم PWA للتثبيت والعمل بدون إنترنت.",
  },

  // Projects
  "projects.kicker": { en: "Selected Work", ar: "معرض الأعمال" },
  "projects.title": { en: "Featured & Shipped Projects", ar: "أبرز المشاريع والمنتجات" },
  "projects.subtitle": {
    en: "Production cash & fintech systems, React applications, and native web experiences.",
    ar: "منظومات كاش ومالية حقيقية، تطبيقات React متقدمة، ومواقع ويب متجاوبة.",
  },
  "projects.featured.label": { en: "Flagship Systems · Elaasar Cash & Raseedi", ar: "أنظمة رائدة · الأعصر كاش ورصيدي" },
  "projects.filter.all": { en: "All Projects", ar: "كل المشاريع" },
  "projects.filter.featured": { en: "Featured", ar: "المميزة" },
  "projects.filter.fintech": { en: "Cash & Fintech", ar: "الكاش والمالية" },
  "projects.filter.react": { en: "React Apps", ar: "تطبيقات React" },
  "projects.filter.native": { en: "HTML / CSS / JS", ar: "مواقع Native" },
  "projects.search.placeholder": {
    en: "Search by name or tech (e.g. Firebase, Supabase, Recharts)...",
    ar: "ابحث باسم المشروع أو التقنية (مثل Firebase أو Supabase أو Recharts)...",
  },
  "projects.live": { en: "Live Demo", ar: "معاينة حية" },
  "projects.code": { en: "Source", ar: "الكود" },
  "projects.details": { en: "Case Study", ar: "التفاصيل" },

  // Skills
  "skills.kicker": { en: "Tech Stack", ar: "الترسانة التقنية" },
  "skills.title": { en: "Tools & technologies I ship with", ar: "الأدوات والتقنيات التي أعمل بها" },
  "skills.subtitle": {
    en: "A focused modern front-end stack paired with cloud backends, WebSockets, and data visualization.",
    ar: "مجموعة تقنيات حديثة متكاملة للواجهات الأمامية مع قواعد البيانات السحابية والرسوم البيانية.",
  },

  // Contact
  "contact.kicker": { en: "Contact", ar: "تواصل معي" },
  "contact.title": { en: "Let's build something remarkable", ar: "لنبنِ مشروعًا استثنائيًا معًا" },
  "contact.subtitle": {
    en: "Have an idea, product redesign, or front-end role in mind? Reach out directly or send a message below.",
    ar: "لديك فكرة مشروع، تجديد واجهة، أو فرصة عمل؟ تواصل معي مباشرة أو أرسل رسالتك هنا.",
  },
  "contact.direct": { en: "Direct Channels", ar: "قنوات التواصل المباشر" },
  "contact.copyEmail": { en: "Copy Email", ar: "نسخ البريد" },
  "contact.copied": { en: "Email copied to clipboard!", ar: "تم نسخ البريد الإلكتروني!" },
  "contact.availability": { en: "Response time: within 24 hours", ar: "متوسط الرد: خلال 24 ساعة" },
  "contact.name": { en: "Your Name", ar: "الاسم" },
  "contact.email": { en: "Email Address", ar: "البريد الإلكتروني" },
  "contact.message": { en: "Project details or message", ar: "تفاصيل المشروع أو رسالتك" },
  "contact.send": { en: "Send via Email App", ar: "إرسال الرسالة" },
  "contact.sending": { en: "Opening mail client...", ar: "جاري تجهيز الرسالة..." },
  "contact.success": {
    en: "Message ready in your email client!",
    ar: "تم تجهيز الرسالة لإرسالها بنجاح!",
  },

  // Footer
  "footer.rights": {
    en: "Crafted with React, TypeScript & Framer Motion.",
    ar: "صُمم وطُوّر بـ React و TypeScript و Framer Motion.",
  },
  "footer.tagline": { en: "Engineered for speed & clarity.", ar: "مبني بعناية للسرعة والوضوح." },
  "footer.top": { en: "Back to top", ar: "للأعلى" },
};

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: (key: keyof typeof dict) => string;
  dir: "ltr" | "rtl";
};

const I18nCtx = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const stored = (typeof window !== "undefined" && localStorage.getItem("lang")) as Lang | null;
    if (stored === "ar" || stored === "en") setLangState(stored);
  }, []);

  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang]);

  const setLang = (l: Lang) => {
    localStorage.setItem("lang", l);
    setLangState(l);
  };

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      toggle: () => setLang(lang === "en" ? "ar" : "en"),
      t: (key) => dict[key]?.[lang] ?? String(key),
      dir: lang === "ar" ? "rtl" : "ltr",
    }),
    [lang],
  );

  return <I18nCtx.Provider value={value}>{children}</I18nCtx.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nCtx);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
