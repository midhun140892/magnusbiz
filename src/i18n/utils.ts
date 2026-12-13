import { translations, type Lang } from './translations';

export function getTranslations(lang: Lang) {
  return translations[lang];
}

export function getLocalePath(lang: Lang, slug: string): string {
  const cleanSlug = slug.replace(/^\/+|\/+$/g, '');
  if (lang === 'en') {
    return cleanSlug ? `/${cleanSlug}` : '/';
  }
  return cleanSlug ? `/ar/${cleanSlug}` : '/ar';
}

export function getAlternateUrl(currentPath: string, targetLang: Lang): string {
  // Normalize trailing slashes
  const normalized = currentPath.replace(/\/+$/, '') || '/';
  const withoutAr = normalized.replace(/^\/ar(?=\/|$)/, '') || '/';

  if (targetLang === 'ar') {
    return withoutAr === '/' ? '/ar' : `/ar${withoutAr}`;
  }
  return withoutAr;
}
