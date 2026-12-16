import {
  CLIENT_CONFIG_BOOTSTRAP_ELEMENT_ID,
  IFRAME_MEDIA_PERMISSIONS_BOOTSTRAP_ELEMENT_ID,
} from 'twenty-shared/constants';
import {
  BRANDING_BOOTSTRAP_ELEMENT_ID,
  type Branding,
} from 'twenty-shared/branding';
import { type IframeMediaPermission } from 'twenty-shared/types';

import { renderBrandingHead } from 'src/engine/core-modules/frontend/utils/render-branding-head.util';
import { serializeJsonForHtmlScript } from 'src/engine/core-modules/frontend/utils/serialize-json-for-html-script.util';

export const renderFrontendHtml = ({
  template,
  clientConfig,
  iframeMediaPermissions,
  branding,
  origin,
  path,
}: {
  template: string;
  clientConfig: object;
  iframeMediaPermissions: IframeMediaPermission[];
  branding: Branding;
  origin: string;
  path: string;
}): string =>
  template
    .replace(
      /<!-- BEGIN: Twenty Branding[\s\S]*?<!-- END: Twenty Branding -->/,
      () => renderBrandingHead({ branding, origin, path }),
    )
    .replace(
      /<!-- BEGIN: Twenty Config -->[\s\S]*?<!-- END: Twenty Config -->/,
      '<script id="twenty-env-config">window._env_ = {};</script>',
    )
    .replace(
      '</head>',
      () =>
        `<script id="${CLIENT_CONFIG_BOOTSTRAP_ELEMENT_ID}" type="application/json">${serializeJsonForHtmlScript(clientConfig)}</script>` +
        `<script id="${IFRAME_MEDIA_PERMISSIONS_BOOTSTRAP_ELEMENT_ID}" type="application/json">${serializeJsonForHtmlScript(iframeMediaPermissions)}</script>` +
        `<script id="${BRANDING_BOOTSTRAP_ELEMENT_ID}" type="application/json">${serializeJsonForHtmlScript(branding)}</script></head>`,
    );
