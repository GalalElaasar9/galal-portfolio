import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Eye, Github, Search, Sparkles, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import raseediCover from "@/assets/raseedi-cover.svg";
import alasrCover from "@/assets/alasr-cover.svg";
import weatherApp from "@/assets/weather-app.png";
import youtubeClone from "@/assets/youtube-clone.png";
import prayerTimes from "@/assets/prayer-times.png";
import kanbanBoard from "@/assets/kanban-board.png";
import insightStabilityCenter from "@/assets/insight-stability-center.png";
import bloodBank from "@/assets/blood-bank.png";
import travel from "@/assets/travel.jpg";
import SpecialDesign from "@/assets/Special Design.jpg";
import food from "@/assets/food website.jpg";
import interior from "@/assets/interior.jpg";
import social from "@/assets/social.jpg";
import Elaasar from "@/assets/Elaasar.jpg";
import photo from "@/assets/photo.jpg";
import masbaa from "@/assets/masbaa.jpg";
import education from "@/assets/education.jpg";
import { useDeviceTier } from "@/hooks/use-device-tier";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { useI18n } from "@/lib/i18n";
import { AnimatedCount } from "./AnimatedCount";
import { ProjectModal } from "./ProjectModal";
import { ProjectSkeleton } from "./ProjectSkeleton";
import { ProjectsEmptyState } from "./ProjectsEmptyState";
import type { Category, Project } from "./project-types";

const projects: Project[] = [
  {
    id: "raseedi",
    title: "Raseedi — Income & Expense Tracker",
    titleAr: "رصيدي — متتبع الدخل والطلاب والمصروفات",
    featured: true,
    badgeEn: "Fintech · Cloud PWA",
    badgeAr: "تطبيق مالي · PWA",
    year: "2026",
    descEn:
      "A real-time personal finance, student subscription, and expense tracking PWA with Supabase Realtime sync, Firebase Auth, and interactive Recharts analytics.",
    descAr:
      "تطبيق ويب تقدمي (PWA) متكامل لتتبع الدخل الشهري، حسابات الطلاب، والمصروفات مع مزامنة سحابية لحظية عبر Supabase ورسوم بيانية تفاعلية.",
    longEn:
      "Raseedi is an Arabic-first Progressive Web App engineered to manage monthly income streams, student subscriptions, withdrawals, and savings goals in one unified workspace. It combines account-isolated local-first storage with real-time cloud synchronization via Supabase Realtime and Firebase Authentication, plus interactive Bar and Donut analytics powered by Recharts.",
    longAr:
      "رصيدي هو تطبيق ويب تقدمي (PWA) مصمم لإدارة مصادر الدخل الشهري، اشتراكات الطلاب، المسحوبات، والأهداف المالية في مساحة واحدة منظمة. يجمع بين التخزين المحلي المعزول لكل حساب والمزامنة السحابية الفورية عبر Supabase Realtime و Firebase Auth، مع تحليلات ورسوم بيانية تفاعلية باستخدام Recharts ودعم التثبيت والعمل دون اتصال.",
    highlightsEn: [
      "Real-time cloud sync with Supabase & Firebase Auth",
      "Net remaining balance, retention rate & goal tracker",
      "Interactive monthly growth & category charts (Recharts)",
      "Student subscription manager & installable offline PWA",
    ],
    highlightsAr: [
      "مزامنة سحابية فورية عبر Supabase و Firebase Auth",
      "حساب صافي الرصيد المتبقي ونسبة الادخار والأهداف الشهرية",
      "رسوم بيانية تفاعلية لنمو الدخل وتوزيع المصادر (Recharts)",
      "إدارة اشتراكات الطلاب مع دعم كامل للتثبيت كتطبيق PWA",
    ],
    stack: ["React", "Tailwind CSS", "Recharts", "Supabase", "Firebase", "PWA"],
    link: "https://monthly-income-steel.vercel.app/",
    repo: "https://github.com/GalalElaasar9/monthly-income.git",
    cover: raseediCover,
    gallery: [raseediCover],
    category: "react",
  },
  {
    id: "al-asr",
    title: "Al-Asr — Daily Planner & Worship Companion",
    titleAr: "العَصر — رفيق التخطيط اليومي والأوراد",
    featured: true,
    badgeEn: "Productivity · Daily",
    badgeAr: "تخطيط يومي · أوراد",
    year: "2026",
    descEn:
      "A calm, distraction-free daily planner combining personal tasks, habits, goals, daily Quran Wird, and morning/evening Adhkar in one serene interface.",
    descAr:
      "منصة هادئة ومريحة للتخطيط اليومي، تنظيم المهام والأهداف، ومتابعة العادات والورد اليومي من القرآن والأذكار بدون ضغط أو تشتيت.",
    longEn:
      "Al-Asr (العَصر) is a thoughtfully crafted Arabic daily planning and faith companion designed to bring focus and consistency to everyday routines. It unites Today & Calendar planning, personal goals and habits, daily Quran Wird progress tracking, morning and evening Adhkar, and calm daily reflection in a clean, responsive layout.",
    longAr:
      "تطبيق العَصر هو مساحة رقمية هادئة تجمع بين التخطيط اليومي ومتابعة الأوراد الإيمانية بسهولة وبلا تعقيد. يضم أقسام التخطيط والتقويم، إدارة المهام والأهداف والعادات، متابعة الورد اليومي من القرآن الكريم، أذكار الصباح والمساء، والمراجعة اليومية في واجهة عربية متوازنة ومريحة للعين.",
    highlightsEn: [
      "Unified Today view, calendar & daily priorities (#daily)",
      "Daily Quran Wird tracker & morning/evening Adhkar",
      "Habit streaks, personal goals & worship consistency",
      "Calm Arabic RTL typography & distraction-free UX",
    ],
    highlightsAr: [
      "واجهة التخطيط اليومي والتقويم ومتابعة الأولويات (#daily)",
      "متابعة الورد اليومي من القرآن الكريم وأذكار الصباح والمساء",
      "تتبع العادات والأهداف والعبادات وسلسلة الالتزام",
      "تجربة استخدام عربية هادئة وخالية من التشتيت",
    ],
    stack: ["React", "Tailwind CSS", "Arabic RTL", "Responsive UI"],
    link: "https://elaasar.vercel.app/#daily",
    cover: alasrCover,
    gallery: [alasrCover],
    category: "react",
  },
  {
    id: "blood-bank",
    title: "Blood Bank",
    titleAr: "بنك الدم — منصة إدارة التبرع بالدم",
    featured: true,
    year: "2025",
    descEn:
      "A blood donation and management platform connecting donors with hospitals and patients to accelerate urgent blood requests.",
    descAr:
      "منصة لإدارة التبرع بالدم تربط بين المتبرعين والمستشفيات والمرضى لتسهيل وتنظيم عمليات طلب والتبرع بالدم.",
    longEn:
      "Blood Bank is a modern blood donation management platform designed to streamline communication between blood donors, patients, and healthcare organizations. Users can register as donors, search for available blood types, and manage donation requests with Clerk authentication and Hygraph CMS integration.",
    longAr:
      "Blood Bank هو نظام حديث لإدارة التبرع بالدم تم تصميمه لتسهيل التواصل بين المتبرعين والمرضى والجهات الطبية. يتيح النظام تسجيل المتبرعين، والبحث عن فصائل الدم المتاحة، وإدارة طلبات التبرع بشكل منظم مع نظام مصادقة آمن عبر Clerk وإدارة محتوى بـ Hygraph.",
    highlightsEn: [
      "Blood donor & urgent request management workflow",
      "Authentication and role handling powered by Clerk",
      "Structured healthcare data powered by Hygraph",
      "Responsive Arabic RTL & accessible interface",
    ],
    highlightsAr: [
      "نظام لإدارة المتبرعين وطلبات الدم العاجلة",
      "إدارة تسجيل الدخول والصلاحيات باستخدام Clerk",
      "إدارة وتنظيم البيانات الطبية عبر Hygraph",
      "واجهة استخدام متجاوبة وسهلة الاستخدام",
    ],
    stack: ["React", "Vite", "TypeScript", "Clerk", "Hygraph"],
    link: "https://blood-bank-al-salhiyah-university.netlify.app/",
    repo: "https://github.com/GalalElaasar9/Blood-Bank.git",
    cover: bloodBank,
    gallery: [bloodBank],
    category: "react",
  },
  {
    id: "insight-stability-center",
    title: "Insight Stability Center",
    titleAr: "Insight Stability Center — منصة المعامل والأبحاث",
    featured: true,
    year: "2025",
    descEn:
      "A scientific research and pharmaceutical stability platform for managing industrial samples and analytical testing workflows.",
    descAr:
      "منصة بحثية ومعملية لإدارة العينات الصناعية وتحليل نتائج اختبارات الثبات الدوائي في بيئة منظمة.",
    longEn:
      "Insight Stability Center is a scientific research and laboratory data management platform built to handle pharmaceutical and industrial sample workflows. It supports structured sample registration, systematic test organization, bilingual EN/AR switching, and clear analytical presentation.",
    longAr:
      "Insight Stability Center هو نظام بحثي ومعملي لإدارة بيانات العينات الدوائية والصناعية وعمليات التحليل. يتيح تسجيل العينات بشكل منظم، وتنظيم بيانات الاختبارات بطريقة منهجية، وعرض الخدمات والنتائج التحليلية بوضوح مع دعم اللغتين.",
    highlightsEn: [
      "Scientific sample & stability data workflows",
      "Bilingual EN/AR corporate research experience",
      "Traceable and structured service catalog",
      "High-contrast pharmaceutical UI design",
    ],
    highlightsAr: [
      "تنظيم بيانات العينات العلمية ودراسات الثبات",
      "واجهة ثنائية اللغة (عربي / إنجليزي)",
      "هيكلة دقيقة وقابلة للتتبع لخدمات التحاليل",
      "تصميم احترافي مخصص لبيئات البحث العلمي",
    ],
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS"],
    link: "https://insight-stability-center9.vercel.app/",
    repo: "https://github.com/GalalElaasar9/insight-stability-center2.git",
    cover: insightStabilityCenter,
    gallery: [insightStabilityCenter],
    category: "react",
  },
  {
    id: "kanban-board",
    title: "Kanban Board",
    titleAr: "لوحة Kanban لإدارة المهام",
    descEn: "A task management Kanban board for organizing and tracking work items with drag and drop.",
    descAr: "لوحة إدارة مهام تفاعلية لتنظيم وتتبع المهام بالسحب والإفلات بطريقة Kanban.",
    longEn:
      "A responsive Kanban board application that helps users organize tasks across To Do, In Progress, and Done columns. Supports smooth drag-and-drop interactions, Zustand state management, and strict TypeScript typing.",
    longAr:
      "تطبيق لوحة مهام متجاوب يساعد المستخدمين على تنظيم أعمالهم عبر أعمدة To Do و In Progress و Done، مع دعم السحب والإفلات وإدارة الحالة عبر Zustand وبنية TypeScript آمنة.",
    highlightsEn: [
      "Drag-and-drop task management across columns",
      "Global state management with Zustand",
      "Type-safe architecture with TypeScript",
      "Responsive and clean task cards UI",
    ],
    highlightsAr: [
      "إدارة المهام بالسحب والإفلات بين الأعمدة",
      "إدارة الحالة بكفاءة باستخدام Zustand",
      "استخدام TypeScript لضمان أمان الكود",
      "تصميم متجاوب ونظيف للبطاقات",
    ],
    stack: ["React", "Zustand", "Vite", "TypeScript"],
    link: "https://kanban-board-smoky-zeta.vercel.app/",
    repo: "https://github.com/GalalElaasar9/Kanban-board.git",
    cover: kanbanBoard,
    gallery: [kanbanBoard],
    category: "react",
  },
  {
    id: "youtube-clone",
    title: "YouTube Clone",
    titleAr: "منصة فيديوهات مشابهة ليوتيوب",
    descEn: "A YouTube-inspired video platform with category browsing, search, and responsive playback UI.",
    descAr: "منصة فيديوهات مستوحاة من يوتيوب مع التصفح حسب التصنيف، البحث، وتصميم متجاوب.",
    longEn:
      "A responsive YouTube clone allowing users to browse trending videos, filter by category, search content, and watch videos in a familiar, modern interface built with React and Material UI.",
    longAr:
      "تطبيق يحاكي منصة يوتيوب، يتيح للمستخدمين تصفح الفيديوهات الشائعة، التصنيف حسب الفئات، البحث عن المحتوى، ومشاهدة الفيديوهات في واجهة حديثة وسريعة مبنية بـ React و MUI.",
    highlightsEn: [
      "Video browsing and category filtering",
      "Instant search functionality for videos",
      "Responsive layout across desktop and mobile",
      "Clean, modern YouTube-inspired UI",
    ],
    highlightsAr: [
      "تصفح الفيديوهات وتصنيفها حسب الفئات",
      "إمكانية البحث السريع عن الفيديوهات",
      "تصميم متجاوب لكل الأجهزة",
      "واجهة حديثة ومألوفة للمستخدم",
    ],
    stack: ["React", "MUI", "Vite"],
    link: "https://youtube55.netlify.app/",
    repo: "https://github.com/GalalElaasar9/youtube_clone.git",
    cover: youtubeClone,
    gallery: [youtubeClone],
    category: "react",
  },
  {
    id: "weather-app",
    title: "Weather App",
    titleAr: "تطبيق حالة الطقس المباشر",
    descEn: "A real-time weather forecasting app with city search and clean responsive metrics.",
    descAr: "تطبيق لعرض حالة الطقس ببيانات مباشرة مع البحث عن المدن وتصميم متجاوب.",
    longEn:
      "A responsive weather application allowing users to check current weather conditions and forecasts across cities worldwide, displaying temperature, humidity, and wind speed in a crisp interface.",
    longAr:
      "تطبيق لعرض حالة الطقس يتيح للمستخدم معرفة الطقس الحالي والتوقعات لمدن مختلفة حول العالم، مع عرض درجة الحرارة، الرطوبة، وسرعة الرياح في واجهة بسيطة وسريعة.",
    highlightsEn: [
      "Real-time weather data fetching",
      "Search by city name",
      "Responsive layout for all viewports",
      "Clean, fast-loading UI",
    ],
    highlightsAr: [
      "جلب بيانات الطقس بشكل مباشر",
      "البحث عن المدن بسهولة",
      "تصميم متجاوب لكل الأجهزة",
      "واجهة بسيطة وسريعة الاستجابة",
    ],
    stack: ["React", "Bootstrap", "Vite"],
    link: "https://weather-app-9999.netlify.app/",
    repo: "https://github.com/GalalElaasar9/weather-app.git",
    cover: weatherApp,
    gallery: [weatherApp],
    category: "react",
  },
  {
    id: "prayer-times",
    title: "Prayer Times",
    titleAr: "تطبيق مواقيت الصلاة",
    descEn: "An Islamic app to display daily prayer times by governorate/location with countdown timer.",
    descAr: "تطبيق إسلامي لعرض مواعيد الصلاة اليومية حسب المحافظة مع عدّاد تنازلي للصلاة القادمة.",
    longEn:
      "A responsive prayer times application helping users track accurate daily prayer schedules based on their selected location, featuring a live countdown to the upcoming prayer in a clear Arabic interface.",
    longAr:
      "تطبيق لعرض مواعيد الصلاة يساعد المستخدمين على معرفة أوقات الصلاة اليومية بدقة بناءً على محافظتهم أو موقعهم، مع عداد مباشر للصلاة القادمة وتصميم عربي واضح.",
    highlightsEn: [
      "Accurate daily prayer schedules by location",
      "Live countdown to upcoming prayer",
      "Responsive layout across mobile and desktop",
      "Clear and accessible Arabic UI",
    ],
    highlightsAr: [
      "عرض مواعيد الصلاة بدقة حسب المحافظة",
      "عدّاد مباشر للوقت المتبقي حتى الصلاة القادمة",
      "تصميم متجاوب لكل الأجهزة",
      "واجهة عربية واضحة وسهلة الاستخدام",
    ],
    stack: ["React", "Bootstrap", "Vite"],
    link: "https://prayer-times99.netlify.app/",
    repo: "https://github.com/GalalElaasar9/prayer-times.git",
    cover: prayerTimes,
    gallery: [prayerTimes],
    category: "react",
  },
  {
    id: "social-Media",
    title: "Social Media Website",
    titleAr: "واجهة موقع تواصل اجتماعي",
    descEn: "A social media UI with feeds, stories, themes, and interactive messaging layout.",
    descAr: "موقع سوشيال ميديا يعرض منشورات وتفاعلات وقصص بتصميم متجاوب.",
    longEn:
      "A social media interface allowing users to explore stories, browse posts, customize theme accents, and interact with a modern multi-column feed layout built with pure HTML, CSS, and JavaScript.",
    longAr:
      "واجهة موقع تواصل اجتماعي تتيح للمستخدمين تصفح المنشورات والقصص والتفاعل معها وتخصيص الألوان في تصميم حديث باستخدام HTML و CSS و JavaScript فقط.",
    highlightsEn: [
      "Multi-column social media feed & stories",
      "Interactive UI controls & theme customization",
      "Responsive layout for all screen sizes",
      "Built with pure HTML, CSS, and JavaScript",
    ],
    highlightsAr: [
      "تصميم حديث لواجهة السوشيال ميديا والقصص",
      "عناصر تفاعلية وإمكانية تخصيص المظهر",
      "تصميم متجاوب لكل أحجام الشاشات",
      "مبني باستخدام HTML و CSS و JavaScript فقط",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Font Awesome"],
    link: "https://galalelaasar9.github.io/Social-Media-Elaasar/",
    repo: "https://github.com/GalalElaasar9/Social-Media-Elaasar.git",
    cover: social,
    gallery: [social],
    category: "native",
  },
  {
    id: "eduction-Media",
    title: "Education Website",
    titleAr: "موقع تعليمي للكورسات",
    descEn: "An education website for showcasing courses, instructors, and learning tracks.",
    descAr: "موقع تعليمي لعرض الكورسات والمدرسين والمحتوى التعليمي.",
    longEn:
      "An education website designed to showcase courses, instructors, and learning programs in an organized layout with smooth navigation and responsive design built using HTML, CSS, and JavaScript.",
    longAr:
      "موقع تعليمي مصمم لعرض الكورسات والمدرسين والبرامج التعليمية بشكل منظم وجذاب مع تجربة مستخدم مريحة باستخدام HTML و CSS و JavaScript.",
    highlightsEn: [
      "Courses and instructors showcase",
      "Clean, structured section layout",
      "Responsive design for all devices",
      "Smooth navigation between sections",
    ],
    highlightsAr: [
      "عرض الكورسات والمدرسين",
      "تصميم منظم وسهل الاستخدام",
      "تصميم متجاوب لكل الأجهزة",
      "تنقل سلس بين أقسام الموقع",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Font Awesome"],
    link: "https://education-website-0100.netlify.app/",
    repo: "https://github.com/GalalElaasar9/Education-website.git",
    cover: education,
    gallery: [education],
    category: "native",
  },
  {
    id: "Tarvel",
    title: "Travel Website",
    titleAr: "موقع سياحة وسفر",
    descEn: "A travel website to explore destinations, tour packages, and booking sections.",
    descAr: "موقع سفر لعرض الوجهات السياحية والعروض وأقسام الحجز بتصميم جذاب.",
    longEn:
      "A travel website showcasing popular destinations, travel offers, and tour packages in an engaging layout with smooth scrolling and responsive design built with HTML, CSS, and JavaScript.",
    longAr:
      "موقع سفر مصمم لعرض الوجهات السياحية والعروض وباقات الرحلات بشكل جذاب مع تصميم بصري مميز وتنقل سلس باستخدام HTML و CSS و JavaScript.",
    highlightsEn: [
      "Travel destinations & offers showcase",
      "Attractive visual layout",
      "Responsive across mobile and desktop",
      "Smooth scrolling navigation",
    ],
    highlightsAr: [
      "عرض الوجهات السياحية والعروض",
      "تصميم حديث وجذاب",
      "تصميم متجاوب لكل الأجهزة",
      "تنقل سلس بين أقسام الموقع",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Font Awesome"],
    link: "https://travel-tau-gules.vercel.app/",
    repo: "https://github.com/GalalElaasar9/travel.git",
    cover: travel,
    gallery: [travel],
    category: "native",
  },
  {
    id: "special",
    title: "Special Design Website",
    titleAr: "موقع أعمال Special Design",
    descEn: "A modern agency & business landing website with interactive layout customization.",
    descAr: "موقع بزنس بتصميم حديث ومنظم مع تجربة متجاوبة.",
    longEn:
      "A modern business website built to present services, skills, and portfolio galleries in a structured layout with interactive color customization using HTML, CSS, and JavaScript.",
    longAr:
      "موقع بزنس مصمم لعرض الخدمات والمحتوى بشكل احترافي ومنظم مع تنقل سلس وتخصيص المظهر باستخدام HTML و CSS و JavaScript.",
    highlightsEn: [
      "Structured business landing layout",
      "Interactive customization options",
      "Responsive across viewports",
      "Smooth section navigation",
    ],
    highlightsAr: [
      "تصميم حديث ومنظم للمواقع التجارية",
      "تقسيم واضح ومنسق للمحتوى",
      "تصميم متجاوب لكل الأجهزة",
      "تنقل سلس وتجربة مستخدم مريحة",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Font Awesome"],
    link: "https://special999.netlify.app/",
    repo: "https://github.com/GalalElaasar9/Special-Design.git",
    cover: SpecialDesign,
    gallery: [SpecialDesign],
    category: "native",
  },
  {
    id: "food-website",
    title: "Food Website",
    titleAr: "موقع مطعم ومنيو أكلات",
    descEn: "A restaurant website to showcase menus, signature dishes, and food services.",
    descAr: "موقع مطعم لعرض المنيو والأكلات والخدمات بشكل جذاب.",
    longEn:
      "A restaurant website designed to present dishes, menu categories, and customer reviews in an appetizing, responsive layout using HTML, CSS, and JavaScript.",
    longAr:
      "موقع مطعم حديث مصمم لعرض الأكلات وأقسام المنيو والخدمات بشكل جذاب وسهل الاستخدام مع تجربة تصفح سلسة باستخدام HTML و CSS و JavaScript.",
    highlightsEn: [
      "Food menu and dishes showcase",
      "Appetizing modern UI layout",
      "Responsive across devices",
      "Smooth browsing experience",
    ],
    highlightsAr: [
      "عرض المنيو والأكلات بشكل منظم",
      "تصميم حديث وجذاب",
      "تصميم متجاوب لكل الأجهزة",
      "تنقل سلس بين أقسام الموقع",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Font Awesome"],
    link: "https://food-website999.netlify.app/",
    repo: "https://github.com/GalalElaasar9/Food-Website99.git",
    cover: food,
    gallery: [food],
    category: "native",
  },
  {
    id: "interior-elaasar",
    title: "Interior Design Website",
    titleAr: "موقع تصميم داخلي وديكور",
    descEn: "An interior design website showcasing home decoration and architectural styling.",
    descAr: "موقع تصميم داخلي لعرض ديكورات المنازل وأفكار التصميم بشكل عصري.",
    longEn:
      "A modern interior design website showcasing home decoration ideas, furniture layouts, and styling concepts in an elegant responsive interface built with HTML, CSS, and JavaScript.",
    longAr:
      "موقع تصميم داخلي حديث يعرض أفكار ديكور المنازل وتنسيق الأثاث وأنماط التصميم الداخلي بشكل بصري أنيق ومنظم باستخدام HTML و CSS و JavaScript.",
    highlightsEn: [
      "Interior design & decor gallery",
      "Elegant editorial UI layout",
      "Responsive across devices",
      "Smooth section transitions",
    ],
    highlightsAr: [
      "عرض أفكار التصميم الداخلي والديكورات",
      "تصميم أنيق وحديث",
      "تصميم متجاوب لكل الأجهزة",
      "تنقل سلس بين الأقسام",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Font Awesome"],
    link: "https://interior-elaasar-000.netlify.app/",
    repo: "https://github.com/GalalElaasar9/Interior-Project.git",
    cover: interior,
    gallery: [interior],
    category: "native",
  },
  {
    id: "elaasar-website",
    title: "Elaasar Classic Template",
    titleAr: "قالب الأعصر الكلاسيكي",
    descEn: "A rich multi-section template with mega-menu, stats, events, and pricing components.",
    descAr: "قالب ويب متكامل يضم قائمة ضخمة وأقسام مقالات وإحصائيات وخطط أسعار.",
    longEn:
      "A multi-section web template engineered with HTML, CSS, Sass, and JavaScript featuring a mega-menu navigation bar, articles grid, gallery, testimonials, pricing plans, and interactive stats.",
    longAr:
      "قالب ويب متعدد الأقسام مبني بـ HTML و CSS و Sass و JavaScript، يتضمن قائمة تنقل موسعة، معرض أعمال، آراء العملاء، خطط الأسعار، والإحصائيات.",
    highlightsEn: [
      "Interactive mega-menu & multi-section grid",
      "Modular Sass styling architecture",
      "Responsive layout for all viewports",
      "Pricing plans, events & stats sections",
    ],
    highlightsAr: [
      "قائمة تنقل موسعة وتنظيم متعدد الأقسام",
      "هيكلة تنسيقات معيارية باستخدام Sass",
      "تصميم متجاوب لكل الأجهزة",
      "أقسام الأسعار والفعاليات والإحصائيات",
    ],
    stack: ["HTML", "CSS", "Sass", "JavaScript", "Font Awesome"],
    link: "https://github.com/GalalElaasar9",
    cover: Elaasar,
    gallery: [Elaasar],
    category: "native",
  },
  {
    id: "photography-website",
    title: "Photography Portfolio Website",
    titleAr: "معرض أعمال تصوير فوتوغرافي",
    descEn: "A photography portfolio website to showcase creative photos and visual galleries.",
    descAr: "موقع بورتفوليو للتصوير لعرض الصور والأعمال البصرية بشكل احترافي.",
    longEn:
      "A photography portfolio website designed to present visual work and creative shots in a clean gallery layout using HTML, CSS, Sass, and JavaScript.",
    longAr:
      "موقع بورتفوليو للتصوير يعرض الأعمال الفوتوغرافية والصور الإبداعية في معرض أنيق وتصميم متجاوب باستخدام HTML و CSS و Sass و JavaScript.",
    highlightsEn: [
      "Minimal photo gallery layout",
      "Visual showcase for creative work",
      "Responsive across all devices",
      "Sass-structured stylesheets",
    ],
    highlightsAr: [
      "معرض صور أنيق وجذاب",
      "عرض أعمال التصوير الفوتوغرافي",
      "تصميم متجاوب لكل الأجهزة",
      "تنقل سلس بين الصور",
    ],
    stack: ["HTML", "CSS", "Sass", "JavaScript", "Font Awesome"],
    link: "https://photography-website-elaasar.netlify.app/",
    repo: "https://github.com/GalalElaasar9/Photography-Portfolio-Website.git",
    cover: photo,
    gallery: [photo],
    category: "native",
  },
  {
    id: "masbaa-website",
    title: "Masbaha (Zikr) Website",
    titleAr: "موقع السبحة الإلكترونية والأذكار",
    descEn: "An Islamic web app for digital tasbeeh and daily remembrance counters.",
    descAr: "موقع إسلامي للسبحة الإلكترونية وعدّ الأذكار اليومية.",
    longEn:
      "A calm Islamic web application helping users keep track of daily tasbeeh and dhikr counts with individual resettable counters built using HTML, CSS, and JavaScript.",
    longAr:
      "تطبيق ويب إسلامي بسيط يساعد المستخدمين على استخدام سبحة إلكترونية لعدّ الأذكار اليومية وإعادة التعيين بواجهة هادئة وبسيطة باستخدام HTML و CSS و JavaScript.",
    highlightsEn: [
      "Multiple digital tasbeeh counters",
      "Calm, distraction-free UI",
      "Individual increment & reset controls",
      "Responsive on mobile and desktop",
    ],
    highlightsAr: [
      "عدادات متعددة للسبحة الإلكترونية",
      "تصميم بسيط وهادئ",
      "إمكانية إعادة التعيين والعد لكل ذكر",
      "تصميم متجاوب لكل الأجهزة",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Font Awesome"],
    link: "https://website-misbaha-zekr.netlify.app/",
    repo: "https://github.com/GalalElaasar9/Website-Misbaha.git",
    cover: masbaa,
    gallery: [masbaa],
    category: "native",
  },
];

export function Projects() {
  const { t, lang } = useI18n();
  const reduced = usePrefersReducedMotion();
  const tier = useDeviceTier();
  const [active, setActive] = useState<"all" | Category>("all");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [openProject, setOpenProject] = useState<Project | null>(null);

  const filters: { value: "all" | Category; label: string }[] = [
    { value: "all", label: t("projects.filter.all") },
    { value: "react", label: "React" },
    { value: "next", label: "Next.js" },
    { value: "native", label: "Native" },
  ];

  const spotlightProjects = useMemo(
    () => projects.filter((p) => p.id === "raseedi" || p.id === "al-asr"),
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const catMatch = active === "all" || p.category === active;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        p.title,
        p.titleAr ?? "",
        p.descEn,
        p.descAr,
        ...p.stack,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [active, query]);

  const skeletonMs = reduced ? 0 : tier === "fast" ? 0 : tier === "slow" ? 420 : 200;

  useEffect(() => {
    if (skeletonMs === 0) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const id = setTimeout(() => setLoading(false), skeletonMs);
    return () => clearTimeout(id);
  }, [active, skeletonMs]);

  const suggestions = filters
    .filter((f) => f.value !== active && f.value !== "all")
    .map((f) => ({
      value: f.value,
      label: f.label,
      count: projects.filter((p) => p.category === f.value).length,
    }))
    .filter((s) => s.count > 0);

  const skeletonCount = Math.min(Math.max(filtered.length || 3, 3), 6);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-mono font-semibold text-primary tracking-widest uppercase">
              {t("projects.kicker")}
            </p>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold tracking-tight">
              {t("projects.title")}
            </h2>
          </div>
          <p className="text-sm md:text-base text-muted-foreground max-w-md">
            {t("projects.subtitle")}
          </p>
        </div>

        {/* Flagship Spotlight (Raseedi & Al-Asr) */}
        {active === "all" && !query.trim() && (
          <div className="mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-primary mb-4">
              <Sparkles className="h-3.5 w-3.5" />
              {t("projects.featured.label")}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {spotlightProjects.map((p, idx) => (
                <motion.article
                  key={p.id}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: reduced ? 0 : idx * 0.08, duration: 0.45 }}
                  whileHover={reduced ? undefined : { y: -4 }}
                  onClick={() => setOpenProject(p)}
                  className="group relative rounded-3xl border border-primary/30 bg-card shadow-[var(--shadow-elegant)] overflow-hidden flex flex-col cursor-pointer text-start"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                    <img
                      src={p.cover}
                      alt={lang === "ar" && p.titleAr ? p.titleAr : p.title}
                      width={1280}
                      height={800}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/15 to-transparent" />
                    <div className="absolute top-4 start-4 flex items-center gap-2">
                      <span
                        className="text-[11px] font-semibold px-3 py-1 rounded-full text-primary-foreground shadow-[var(--shadow-soft)]"
                        style={{ background: "var(--gradient-primary)" }}
                      >
                        {lang === "ar" ? p.badgeAr : p.badgeEn}
                      </span>
                    </div>
                    <div className="absolute top-4 end-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-surface border border-border text-xs font-medium">
                        <Eye className="h-3.5 w-3.5" />
                        {t("projects.details")}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 md:p-7 flex flex-col flex-1 justify-between">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold tracking-tight group-hover:text-primary transition-colors">
                        {lang === "ar" && p.titleAr ? p.titleAr : p.title}
                      </h3>
                      <p className="mt-2.5 text-sm md:text-base text-muted-foreground leading-relaxed">
                        {lang === "ar" ? p.descAr : p.descEn}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {p.stack.map((s) => (
                          <span
                            key={s}
                            className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-accent text-accent-foreground"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-5 border-t border-border/70 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <a
                          href={p.link}
                          onClick={(e) => e.stopPropagation()}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-semibold shadow-[var(--shadow-soft)] hover:opacity-95 transition-opacity"
                        >
                          {t("projects.live")}
                          <ArrowUpRight className="h-3.5 w-3.5 rtl:rotate-[-90deg]" />
                        </a>
                        {p.repo && (
                          <a
                            href={p.repo}
                            onClick={(e) => e.stopPropagation()}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border bg-background/60 hover:border-primary/60 hover:text-primary text-xs font-semibold transition-colors"
                          >
                            <Github className="h-3.5 w-3.5" />
                            {t("projects.code")}
                          </a>
                        )}
                      </div>
                      <span className="text-xs font-medium text-muted-foreground group-hover:text-primary transition-colors">
                        {t("projects.details")} →
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}

        {/* Filter & Search Toolbar */}
        <LayoutGroup>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <motion.div layout className="flex flex-wrap gap-2">
              {filters.map((f) => {
                const isActive = active === f.value;
                const count =
                  f.value === "all"
                    ? projects.length
                    : projects.filter((p) => p.category === f.value).length;
                return (
                  <motion.button
                    key={f.value}
                    type="button"
                    layout
                    onClick={() => setActive(f.value)}
                    whileHover={reduced ? undefined : { y: -1 }}
                    whileTap={reduced ? undefined : { scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 500, damping: 36 }}
                    className={`relative px-4 py-2 text-sm font-medium rounded-full border transition-colors cursor-pointer ${
                      isActive
                        ? "border-transparent text-primary-foreground"
                        : "border-border bg-card hover:border-primary/60 hover:text-primary"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="filter-pill"
                        className="absolute inset-0 rounded-full shadow-[var(--shadow-soft)]"
                        style={{ background: "var(--gradient-primary)" }}
                        transition={
                          reduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 34, mass: 0.7 }
                        }
                      />
                    )}
                    <span className="relative inline-flex items-center gap-1.5">
                      {f.label}
                      <motion.span
                        layout
                        transition={{ type: "spring", stiffness: 500, damping: 36 }}
                        className={`text-[10px] min-w-[1.25rem] text-center px-1.5 py-0.5 rounded-full ${
                          isActive ? "bg-white/25" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <AnimatedCount value={count} />
                      </motion.span>
                    </span>
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="h-4 w-4 text-muted-foreground absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("projects.search.placeholder")}
                aria-label={t("projects.search.placeholder")}
                className="w-full h-10 ps-10 pe-9 rounded-full border border-border bg-card text-sm placeholder:text-muted-foreground/70 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute end-2.5 top-1/2 -translate-y-1/2 h-6 w-6 grid place-items-center rounded-full hover:bg-muted text-muted-foreground cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* All Projects Grid */}
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout" initial={false}>
              {loading ? (
                Array.from({ length: skeletonCount }).map((_, i) => (
                  <motion.div
                    key={`skeleton-${i}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, delay: i * 0.04 }}
                  >
                    <ProjectSkeleton tier={tier} />
                  </motion.div>
                ))
              ) : filtered.length === 0 ? (
                <ProjectsEmptyState
                  key="empty"
                  suggestions={suggestions}
                  hasSearch={Boolean(query.trim())}
                  onResetSearch={() => setQuery("")}
                  onPick={(v) => {
                    setQuery("");
                    setActive(v as "all" | Category);
                  }}
                />
              ) : (
                filtered.map((p, i) => (
                  <motion.article
                    key={p.id}
                    layout
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
                    animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: -16, scale: 0.97 }}
                    transition={{
                      duration: reduced ? 0.15 : 0.35,
                      delay: reduced ? 0 : Math.min(i * 0.03, 0.24),
                      ease: "easeOut",
                    }}
                    whileHover={reduced ? undefined : { y: -5 }}
                    onClick={() => setOpenProject(p)}
                    className="group relative rounded-3xl border border-border bg-card shadow-[var(--shadow-card)] hover:border-primary/40 hover:shadow-[var(--shadow-elegant)] transition-all overflow-hidden flex flex-col cursor-pointer text-start"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                      <img
                        src={p.cover}
                        alt={lang === "ar" && p.titleAr ? p.titleAr : p.title}
                        loading="lazy"
                        width={1280}
                        height={800}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/15 to-transparent opacity-70 group-hover:opacity-40 transition-opacity" />

                      <span className="absolute top-3 start-3 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full glass-surface border border-border font-semibold">
                        {p.category === "next"
                          ? "Next.js"
                          : p.category === "native"
                            ? "Native"
                            : "React"}
                      </span>

                      {p.featured && (
                        <span className="absolute top-3 end-3 inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-primary/90 text-primary-foreground">
                          <Sparkles className="h-2.5 w-2.5" />
                          {lang === "ar" ? "مميز" : "Featured"}
                        </span>
                      )}

                      <div className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-surface border border-border text-xs font-semibold shadow-sm">
                          <Eye className="h-3.5 w-3.5" />
                          {t("projects.details")}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                      <div>
                        <h3 className="text-lg font-bold tracking-tight group-hover:text-primary transition-colors">
                          {lang === "ar" && p.titleAr ? p.titleAr : p.title}
                        </h3>
                        <p className="mt-2 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                          {lang === "ar" ? p.descAr : p.descEn}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {p.stack.slice(0, 4).map((s) => (
                            <span
                              key={s}
                              className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-accent text-accent-foreground"
                            >
                              {s}
                            </span>
                          ))}
                          {p.stack.length > 4 && (
                            <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                              +{p.stack.length - 4}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="mt-5 pt-4 border-t border-border/60 flex items-center justify-between text-xs font-semibold">
                        <div className="flex items-center gap-4">
                          <a
                            href={p.link}
                            onClick={(e) => e.stopPropagation()}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-foreground hover:text-primary transition-colors"
                          >
                            {t("projects.live")} <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                          {p.repo && (
                            <a
                              href={p.repo}
                              onClick={(e) => e.stopPropagation()}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors"
                            >
                              {t("projects.code")} <Github className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))
              )}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>

      <ProjectModal project={openProject} onClose={() => setOpenProject(null)} />
    </section>
  );
}
