import { applyBrandName, resolveBrandingFromEnv } from 'twenty-shared/branding';

// Emails render in the server process, so they read the same BRANDING_* env vars.
export const getEmailBranding = () => resolveBrandingFromEnv(process.env);

export const brandEmailText = (text: string) =>
  applyBrandName(text, getEmailBranding());
