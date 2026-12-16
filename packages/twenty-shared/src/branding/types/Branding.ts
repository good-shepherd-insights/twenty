// Everything a deployment can rebrand. Public by design: it is embedded in the HTML.
export type Branding = {
  name: string;
  shortName: string;
  // Must contain %s, which is replaced by the page title.
  titleTemplate: string;
  description: string;
  websiteUrl: string | null;
  logoUrl: string;
  faviconUrl: string;
  appleTouchIconUrl: string;
  icon192Url: string;
  icon512Url: string;
  maskableIconUrl: string;
  socialImageUrl: string;
  socialImageAlt: string;
  socialImageWidth: number | null;
  socialImageHeight: number | null;
  twitterSite: string | null;
  themeColor: string;
  backgroundColor: string;
};
