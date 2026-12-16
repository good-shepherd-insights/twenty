import { DEFAULT_BRANDING } from '@/branding/constants/DefaultBranding';
import { type Branding } from '@/branding/types/Branding';

type Env = Record<string, string | undefined>;

const HEX_COLOR = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

const readText = (env: Env, key: string): string | undefined => {
  const value = env[key]?.trim();

  return value ? value : undefined;
};

// Absolute http(s) URLs or same-origin paths only; anything else is ignored.
const readUrl = (env: Env, key: string): string | undefined => {
  const value = readText(env, key);

  if (value === undefined) {
    return undefined;
  }

  if (value.startsWith('/') && !value.startsWith('//')) {
    return value;
  }

  try {
    const { protocol } = new URL(value);

    return protocol === 'https:' || protocol === 'http:' ? value : undefined;
  } catch {
    return undefined;
  }
};

const readColor = (env: Env, key: string): string | undefined => {
  const value = readText(env, key);

  return value !== undefined && HEX_COLOR.test(value) ? value : undefined;
};

const readPositiveInteger = (env: Env, key: string): number | undefined => {
  const value = Number(readText(env, key));

  return Number.isInteger(value) && value > 0 ? value : undefined;
};

export const resolveBrandingFromEnv = (env: Env): Branding => {
  const name = readText(env, 'BRANDING_NAME') ?? DEFAULT_BRANDING.name;
  const titleTemplate = readText(env, 'BRANDING_TITLE_TEMPLATE');
  const icon512Url = readUrl(env, 'BRANDING_ICON_512_URL');

  return {
    name,
    shortName: readText(env, 'BRANDING_SHORT_NAME') ?? name,
    titleTemplate: titleTemplate?.includes('%s')
      ? titleTemplate
      : DEFAULT_BRANDING.titleTemplate,
    description:
      readText(env, 'BRANDING_DESCRIPTION') ?? DEFAULT_BRANDING.description,
    websiteUrl:
      readUrl(env, 'BRANDING_WEBSITE_URL') ?? DEFAULT_BRANDING.websiteUrl,
    logoUrl: readUrl(env, 'BRANDING_LOGO_URL') ?? DEFAULT_BRANDING.logoUrl,
    faviconUrl:
      readUrl(env, 'BRANDING_FAVICON_URL') ?? DEFAULT_BRANDING.faviconUrl,
    appleTouchIconUrl:
      readUrl(env, 'BRANDING_APPLE_TOUCH_ICON_URL') ??
      DEFAULT_BRANDING.appleTouchIconUrl,
    icon192Url:
      readUrl(env, 'BRANDING_ICON_192_URL') ?? DEFAULT_BRANDING.icon192Url,
    icon512Url: icon512Url ?? DEFAULT_BRANDING.icon512Url,
    maskableIconUrl:
      readUrl(env, 'BRANDING_MASKABLE_ICON_URL') ??
      icon512Url ??
      DEFAULT_BRANDING.maskableIconUrl,
    socialImageUrl:
      readUrl(env, 'BRANDING_SOCIAL_IMAGE_URL') ??
      DEFAULT_BRANDING.socialImageUrl,
    socialImageAlt: readText(env, 'BRANDING_SOCIAL_IMAGE_ALT') ?? name,
    socialImageWidth:
      readPositiveInteger(env, 'BRANDING_SOCIAL_IMAGE_WIDTH') ??
      DEFAULT_BRANDING.socialImageWidth,
    socialImageHeight:
      readPositiveInteger(env, 'BRANDING_SOCIAL_IMAGE_HEIGHT') ??
      DEFAULT_BRANDING.socialImageHeight,
    twitterSite:
      readText(env, 'BRANDING_TWITTER_SITE') ?? DEFAULT_BRANDING.twitterSite,
    themeColor:
      readColor(env, 'BRANDING_THEME_COLOR') ?? DEFAULT_BRANDING.themeColor,
    backgroundColor:
      readColor(env, 'BRANDING_BACKGROUND_COLOR') ??
      DEFAULT_BRANDING.backgroundColor,
  };
};
