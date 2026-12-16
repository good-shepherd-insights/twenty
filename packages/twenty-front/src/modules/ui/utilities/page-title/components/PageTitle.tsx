import { Helmet } from '@dr.pogodin/react-helmet';
import { formatBrandedPageTitle } from 'twenty-shared/branding';

import { getBranding } from '@/branding/utils/getBranding';
import { useWorkspaceSurface } from '@/ui/layout/hooks/useWorkspaceSurface';

type PageTitleProps = {
  title: string;
};

export const PageTitle = (props: PageTitleProps) => {
  const workspaceSurface = useWorkspaceSurface();

  if (workspaceSurface.type === 'side-panel') {
    return null;
  }

  return (
    <Helmet>
      <title>{formatBrandedPageTitle(props.title, getBranding())}</title>
    </Helmet>
  );
};
