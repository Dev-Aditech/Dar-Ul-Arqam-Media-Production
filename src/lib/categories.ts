export type CategoryKind = "book" | "article";

// Used until the categories table exists, so the site keeps working
export const DEFAULT_CATEGORIES: Record<CategoryKind, string[]> = {
  book: ["Hadith Books", "Aqeedah Books", "Seerah Books", "Fiqh Books", "Fataawaa", "Women's Corner", "Other Islamic Materials"],
  article: ["Hadith", "Story of Islam"],
};

// Admin: every category, plus any name still used by an item
export const mergeCategories = (all: string[] = [], used: string[] = []) => [...all, ...used.filter((u, i) => !all.includes(u) && used.indexOf(u) === i)];

// Public tabs: only categories that have at least one item
export const tabsFor = (all: string[] = [], used: string[] = []) => mergeCategories(all, used).filter((c) => used.includes(c));
