import {
  DEFAULT_BRANDING,
  resolveBrandingFromEnv,
} from 'twenty-shared/branding';

import { renderFrontendHtml } from 'src/engine/core-modules/frontend/utils/render-frontend-html.util';

const TEMPLATE =
  '<html><head><!-- BEGIN: Twenty Branding --><title>Twenty</title><!-- END: Twenty Branding --><!-- BEGIN: Twenty Config --><script>window._env_ = { stale: true };</script><!-- END: Twenty Config --></head><body></body></html>';

const PAGE = {
  branding: DEFAULT_BRANDING,
  origin: 'https://crm.acme.test',
  path: '/objects/people',
};

const getBootstrapContent = ({
  html,
  elementId,
}: {
  html: string;
  elementId: string;
}) =>
  html.match(
    new RegExp(
      `<script id="${elementId}" type="application/json">(.*?)</script>`,
    ),
  )?.[1];

describe('renderFrontendHtml', () => {
  it('embeds the iframe media permissions used for the document policy', () => {
    const html = renderFrontendHtml({
      template: TEMPLATE,
      clientConfig: {},
      ...PAGE,
      iframeMediaPermissions: [
        {
          origin: 'https://phone.example.com',
          microphone: true,
          camera: false,
        },
      ],
    });

    expect(
      JSON.parse(
        getBootstrapContent({
          html,
          elementId: 'twenty-iframe-media-permissions',
        }) ?? '',
      ),
    ).toEqual([
      { origin: 'https://phone.example.com', microphone: true, camera: false },
    ]);
    expect(html).toContain(
      '<script id="twenty-env-config">window._env_ = {};</script>',
    );
  });

  it('escapes markup characters in embedded values', () => {
    const html = renderFrontendHtml({
      template: TEMPLATE,
      clientConfig: {},
      ...PAGE,
      iframeMediaPermissions: [
        {
          origin: '</script><script>alert(1)</script>',
          microphone: true,
          camera: true,
        },
      ],
    });

    expect(html).not.toContain('<script>alert(1)</script>');
    expect(
      getBootstrapContent({
        html,
        elementId: 'twenty-iframe-media-permissions',
      }),
    ).toContain('\\u003c/script\\u003e');
  });

  it('replaces the branding block with escaped, absolute meta tags', () => {
    const branding = resolveBrandingFromEnv({
      BRANDING_NAME: 'Acme "CRM" <b>',
      BRANDING_SOCIAL_IMAGE_URL: '/branding/og.png',
      BRANDING_TWITTER_SITE: '@acme',
    });
    const html = renderFrontendHtml({
      template: TEMPLATE,
      clientConfig: {},
      iframeMediaPermissions: [],
      ...PAGE,
      branding,
    });

    expect(html).not.toContain('<title>Twenty</title>');
    expect(html).toContain('<title>Acme &quot;CRM&quot; &lt;b&gt;</title>');
    expect(html).toContain(
      '<meta property="og:image" content="https://crm.acme.test/branding/og.png" />',
    );
    expect(html).toContain(
      '<link rel="canonical" href="https://crm.acme.test/objects/people" />',
    );
    expect(html).toContain('<meta name="twitter:site" content="@acme" />');
    expect(
      JSON.parse(
        getBootstrapContent({ html, elementId: 'twenty-branding' }) ?? '',
      ).name,
    ).toBe('Acme "CRM" <b>');
  });
});
