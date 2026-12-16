import { type Branding } from 'twenty-shared/branding';
import { isDefined } from 'twenty-shared/utils';

const escapeHtmlAttribute = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const meta = (attribute: 'name' | 'property', key: string, content: string) =>
  `<meta ${attribute}="${key}" content="${escapeHtmlAttribute(content)}" />`;

const link = (attributes: string, href: string) =>
  `<link ${attributes} href="${escapeHtmlAttribute(href)}" />`;

// Crawlers and link unfurlers need absolute URLs for og:url and images.
const toAbsoluteUrl = (url: string, origin: string): string =>
  new URL(url, origin).href;

export const renderBrandingHead = ({
  branding,
  origin,
  path,
}: {
  branding: Branding;
  origin: string;
  path: string;
}): string => {
  const pageUrl = toAbsoluteUrl(path, origin);
  const socialImageUrl = toAbsoluteUrl(branding.socialImageUrl, origin);

  return [
    `<title>${escapeHtmlAttribute(branding.name)}</title>`,
    meta('name', 'description', branding.description),
    meta('name', 'application-name', branding.shortName),
    meta('name', 'apple-mobile-web-app-title', branding.shortName),
    meta('name', 'theme-color', branding.themeColor),
    link('rel="canonical"', pageUrl),
    link('rel="icon" data-rh="true"', branding.faviconUrl),
    link('rel="apple-touch-icon" sizes="180x180"', branding.appleTouchIconUrl),
    link('rel="manifest" crossorigin="use-credentials"', '/manifest.json'),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', branding.name),
    meta('property', 'og:title', branding.name),
    meta('property', 'og:description', branding.description),
    meta('property', 'og:url', pageUrl),
    meta('property', 'og:image', socialImageUrl),
    meta('property', 'og:image:alt', branding.socialImageAlt),
    isDefined(branding.socialImageWidth)
      ? meta('property', 'og:image:width', String(branding.socialImageWidth))
      : '',
    isDefined(branding.socialImageHeight)
      ? meta('property', 'og:image:height', String(branding.socialImageHeight))
      : '',
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', branding.name),
    meta('name', 'twitter:description', branding.description),
    meta('name', 'twitter:image', socialImageUrl),
    meta('name', 'twitter:image:alt', branding.socialImageAlt),
    isDefined(branding.twitterSite)
      ? meta('name', 'twitter:site', branding.twitterSite)
      : '',
  ]
    .filter((tag) => tag !== '')
    .join('');
};
