import { applyBrandName } from '@/branding/utils/applyBrandName';
import { type Branding } from '@/branding/types/Branding';

export const formatBrandedPageTitle = (
  title: string,
  branding: Pick<Branding, 'name' | 'titleTemplate'>,
): string => {
  const brandedTitle = applyBrandName(title, branding);

  // A title that already names the brand would otherwise read "X | Acme | Acme".
  return brandedTitle.includes(branding.name)
    ? brandedTitle
    : branding.titleTemplate.replace('%s', () => brandedTitle);
};
