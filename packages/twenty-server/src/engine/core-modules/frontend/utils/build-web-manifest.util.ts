import { type Branding } from 'twenty-shared/branding';

const PNG = 'image/png';

export const buildWebManifest = (branding: Branding) => ({
  name: branding.name,
  short_name: branding.shortName,
  description: branding.description,
  start_url: '/',
  scope: '/',
  display: 'standalone',
  theme_color: branding.themeColor,
  background_color: branding.backgroundColor,
  icons: [
    { src: branding.icon192Url, sizes: '192x192', type: PNG, purpose: 'any' },
    { src: branding.icon512Url, sizes: '512x512', type: PNG, purpose: 'any' },
    {
      src: branding.maskableIconUrl,
      sizes: '512x512',
      type: PNG,
      purpose: 'maskable',
    },
  ],
});
