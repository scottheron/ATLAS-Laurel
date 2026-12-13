/**
 * Helpers for hosting the site under a sub-path (e.g. GitHub Pages project
 * site at /CRC/). BASE_URL comes from Vite's `base` option and always ends
 * with a slash; when it is '/' every helper here is a no-op.
 */
const BASE = import.meta.env.BASE_URL || '/'
const PREFIX = BASE.replace(/\/$/, '') // '' or '/CRC'

/** Prefix a root-relative URL ('/images/x.jpg') with the deploy base. */
export function withBase(url) {
  if (!PREFIX || typeof url !== 'string' || !url.startsWith('/') || url.startsWith('//')) return url
  if (url === PREFIX || url.startsWith(PREFIX + '/')) return url
  return PREFIX + url
}

/** Inverse of withBase: turn '/CRC/contact-us' into the router path '/contact-us'. */
export function stripBase(url) {
  if (!PREFIX || typeof url !== 'string') return url
  if (url === PREFIX) return '/'
  return url.startsWith(PREFIX + '/') ? url.slice(PREFIX.length) : url
}

/** Prefix every root-relative src/href/srcset attribute in an HTML string. */
export function withBaseHtml(html) {
  if (!PREFIX || !html) return html
  return html.replace(/(\s(?:src|href|srcset|poster)\s*=\s*)(["'])(\/(?!\/)[^"']*)/gi, (m, attr, quote, path) => attr + quote + withBase(path))
}
