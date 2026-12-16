import { type Branding } from '@/branding/types/Branding';

// Upstream Twenty values: an unbranded deployment renders exactly as before.
export const DEFAULT_BRANDING: Branding = {
  name: 'Twenty',
  shortName: 'Twenty',
  titleTemplate: '%s',
  description: 'A modern open-source CRM',
  websiteUrl: null,
  logoUrl:
    'https://twentyhq.github.io/placeholder-images/workspaces/twenty-logo.png',
  faviconUrl: '/images/icons/android/android-launchericon-48-48.png',
  appleTouchIconUrl: '/images/icons/pwa/180.png',
  icon192Url: '/images/icons/pwa/192.png',
  icon512Url: '/images/icons/pwa/512.png',
  maskableIconUrl: '/images/icons/pwa/512.png',
  socialImageUrl:
    'https://raw.githubusercontent.com/twentyhq/twenty/main/docs/static/img/social-card.png',
  socialImageAlt: 'Twenty',
  socialImageWidth: null,
  socialImageHeight: null,
  twitterSite: null,
  themeColor: '#000000',
  backgroundColor: '#ffffff',
};
