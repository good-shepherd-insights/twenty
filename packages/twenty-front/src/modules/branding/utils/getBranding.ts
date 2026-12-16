import { isObject } from '@sniptt/guards';
import {
  BRANDING_BOOTSTRAP_ELEMENT_ID,
  type Branding,
  DEFAULT_BRANDING,
} from 'twenty-shared/branding';

let cachedBranding: Branding | undefined;

// The server writes the deployment's branding into index.html; the Vite dev
// server does not, so the upstream defaults apply there.
const readBootstrappedBranding = (): Branding => {
  const serializedBranding = document.getElementById(
    BRANDING_BOOTSTRAP_ELEMENT_ID,
  )?.textContent;

  try {
    const branding: unknown = JSON.parse(serializedBranding ?? 'null');

    return isObject(branding)
      ? { ...DEFAULT_BRANDING, ...(branding as Partial<Branding>) }
      : DEFAULT_BRANDING;
  } catch {
    return DEFAULT_BRANDING;
  }
};

export const getBranding = (): Branding =>
  (cachedBranding ??= readBootstrappedBranding());
