import { type I18n } from '@lingui/core';
import { Img } from 'react-email';
import { brandEmailText, getEmailBranding } from 'src/utils/branding';

const logoStyle = {
  marginBottom: '40px',
};

type LogoProps = {
  i18n: I18n;
};

export const Logo = ({ i18n }: LogoProps) => {
  return (
    <Img
      src={getEmailBranding().logoUrl}
      alt={brandEmailText(i18n._('Twenty logo'))}
      width="40"
      height="40"
      style={logoStyle}
    />
  );
};
