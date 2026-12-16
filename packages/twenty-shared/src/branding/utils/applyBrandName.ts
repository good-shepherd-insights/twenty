import { DEFAULT_BRANDING } from '@/branding/constants/DefaultBranding';
import { type Branding } from '@/branding/types/Branding';

// Swaps the product name in an already translated string, so upstream message
// ids and every locale catalog stay untouched.
export const applyBrandName = (
  text: string,
  branding: Pick<Branding, 'name'>,
): string =>
  branding.name === DEFAULT_BRANDING.name
    ? text
    : text.replace(/\bTwenty\b/g, () => branding.name);
