export type Locale = 'en' | 'mr';

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALES: readonly Locale[] = ['en', 'mr'];

export type PageKey = 'home' | 'about' | 'products' | 'contact';

const ROUTE_MAP: Record<PageKey, Record<Locale, string>> = {
  home: {
    en: '/',
    mr: '/mr/',
  },
  about: {
    en: '/about',
    mr: '/mr/about',
  },
  products: {
    en: '/products-services',
    mr: '/mr/products-services',
  },
  contact: {
    en: '/contact',
    mr: '/mr/contact',
  },
};

export function getLocalizedPath(page: PageKey, locale: Locale): string {
  return ROUTE_MAP[page][locale];
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === 'en' ? 'mr' : 'en';
}
