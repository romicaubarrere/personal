/** Public paths follow the active Astro base, including browser-loaded media. */
export const siteBase = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const siteOrigin = new URL(import.meta.env.SITE).origin;

export function sitePath(path = ''): string {
  return siteBase + path.replace(/^\/+/, '');
}

export function siteUrl(path = ''): string {
  return new URL(sitePath(path), siteOrigin).href;
}
