import type { ReactNode } from "react";

export type Category = "react" | "next" | "native";

export type Project = {
  id: string;
  title: string;
  titleAr?: string;
  descEn: string;
  descAr: string;
  longEn: string;
  longAr: string;
  highlightsEn: string[];
  highlightsAr: string[];
  stack: string[];
  link: string;
  repo?: string;
  cover: string;
  gallery: string[];
  category: Category;
  featured?: boolean;
  badgeEn?: string;
  badgeAr?: string;
  year?: string;
};

export type WithChildren = { children?: ReactNode };
