export const siteBase = process.env.PORTFOLIO_CUSTOM_DOMAIN === '1' ? '/' : '/personal/';
export function sitePath(path = '') { return siteBase + path.replace(/^\/+/, ''); }
export const sitePrefixPattern = siteBase.slice(0, -1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
