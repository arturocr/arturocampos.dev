import { siteBaseUrl } from './constants.ts';
import { getLocalizedPath } from './util.ts';

interface Alternates {
  canonical: string;
  languages: Record<string, string>;
}

/**
 * Canonical URL of a page plus its translations, so search engines treat them
 * as the same content. Pass `locales` when the page isn't in every language.
 */
export const getAlternates = (
  locale: string,
  path: string,
  locales: string[] = ['en', 'es']
): Alternates => {
  // The Spanish home page is `/es`, `/es/` redirects to it
  const getUrl = (target: string): string =>
    `${siteBaseUrl}${getLocalizedPath(target, path)}`.replace(/\/$/, '');

  const languages = Object.fromEntries(
    locales.map(target => [target, getUrl(target)])
  );
  if (languages.en) languages['x-default'] = languages.en;

  return { canonical: getUrl(locale), languages };
};
