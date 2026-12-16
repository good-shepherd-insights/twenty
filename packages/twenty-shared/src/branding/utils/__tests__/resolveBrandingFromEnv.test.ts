import { DEFAULT_BRANDING } from '@/branding/constants/DefaultBranding';
import { applyBrandName } from '@/branding/utils/applyBrandName';
import { formatBrandedPageTitle } from '@/branding/utils/formatBrandedPageTitle';
import { resolveBrandingFromEnv } from '@/branding/utils/resolveBrandingFromEnv';

describe('resolveBrandingFromEnv', () => {
  it('returns the upstream defaults when nothing is set', () => {
    expect(resolveBrandingFromEnv({})).toEqual(DEFAULT_BRANDING);
  });

  it('reads every variable and derives the fallbacks', () => {
    const branding = resolveBrandingFromEnv({
      BRANDING_NAME: ' Acme CRM ',
      BRANDING_TITLE_TEMPLATE: '%s | Acme CRM',
      BRANDING_ICON_512_URL: 'https://cdn.acme.test/icon-512.png',
      BRANDING_SOCIAL_IMAGE_WIDTH: '1200',
      BRANDING_THEME_COLOR: '#123abc',
    });

    expect(branding).toMatchObject({
      name: 'Acme CRM',
      shortName: 'Acme CRM',
      titleTemplate: '%s | Acme CRM',
      icon512Url: 'https://cdn.acme.test/icon-512.png',
      maskableIconUrl: 'https://cdn.acme.test/icon-512.png',
      socialImageAlt: 'Acme CRM',
      socialImageWidth: 1200,
      themeColor: '#123abc',
    });
  });

  it('ignores unsafe or malformed values', () => {
    const branding = resolveBrandingFromEnv({
      BRANDING_TITLE_TEMPLATE: 'no placeholder',
      BRANDING_LOGO_URL: 'javascript:alert(1)',
      BRANDING_FAVICON_URL: '//evil.test/favicon.ico',
      BRANDING_THEME_COLOR: 'red" onload="x',
      BRANDING_SOCIAL_IMAGE_HEIGHT: '-5',
    });

    expect(branding.titleTemplate).toBe(DEFAULT_BRANDING.titleTemplate);
    expect(branding.logoUrl).toBe(DEFAULT_BRANDING.logoUrl);
    expect(branding.faviconUrl).toBe(DEFAULT_BRANDING.faviconUrl);
    expect(branding.themeColor).toBe(DEFAULT_BRANDING.themeColor);
    expect(branding.socialImageHeight).toBeNull();
  });
});

describe('formatBrandedPageTitle', () => {
  const branding = { name: 'Acme', titleTemplate: '%s | Acme' };

  it('applies the template and swaps the product name', () => {
    expect(formatBrandedPageTitle('Page Not Found | Twenty', branding)).toBe(
      'Page Not Found | Acme',
    );
    expect(formatBrandedPageTitle('People', branding)).toBe('People | Acme');
    expect(formatBrandedPageTitle('Twenty', branding)).toBe('Acme');
  });

  it('leaves text alone for the default brand', () => {
    expect(applyBrandName('Welcome to Twenty', DEFAULT_BRANDING)).toBe(
      'Welcome to Twenty',
    );
  });
});
