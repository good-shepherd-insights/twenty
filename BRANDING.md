# White-label branding

One image, many brands. Branding is read from `BRANDING_*` environment variables
on the **server** container at start-up, so each deployment (for example
`crm.marylandinsights.com` and `crm.goodshepherdinsights.com`) sets its own
values without a rebuild. Unset variables keep Twenty's own branding.

Restart the server container after changing a value.

## Variables

| Variable                        | Default                    | Used for                                                                                                                     |
| ------------------------------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `BRANDING_NAME`                 | `Twenty`                   | `<title>`, `og:site_name`, `og:title`, `twitter:title`, manifest `name`, the word "Twenty" in tab titles, sign-in and emails |
| `BRANDING_SHORT_NAME`           | `BRANDING_NAME`            | manifest `short_name`, `application-name`, `apple-mobile-web-app-title` (keep it ≤ 12 characters)                            |
| `BRANDING_TITLE_TEMPLATE`       | `%s`                       | Browser tab title; `%s` is the page title, e.g. `%s \| Maryland Insights CRM`. Ignored without `%s`                          |
| `BRANDING_DESCRIPTION`          | `A modern open-source CRM` | `description`, `og:description`, `twitter:description`, manifest `description`                                               |
| `BRANDING_WEBSITE_URL`          | none                       | Link in the email footer when rebranded                                                                                      |
| `BRANDING_LOGO_URL`             | Twenty logo                | Default workspace logo in the app and the logo in emails. Use an absolute `https://` URL: emails need one                    |
| `BRANDING_FAVICON_URL`          | Twenty favicon             | `<link rel="icon">` before a workspace logo loads. SVG, ICO or a 32/48 px PNG                                                |
| `BRANDING_APPLE_TOUCH_ICON_URL` | Twenty icon                | `<link rel="apple-touch-icon">`, 180×180 PNG, no transparency                                                                |
| `BRANDING_ICON_192_URL`         | Twenty icon                | Manifest icon, 192×192 PNG                                                                                                   |
| `BRANDING_ICON_512_URL`         | Twenty icon                | Manifest icon, 512×512 PNG                                                                                                   |
| `BRANDING_MASKABLE_ICON_URL`    | `BRANDING_ICON_512_URL`    | Manifest maskable icon, 512×512 PNG with the logo inside the central 80% safe zone                                           |
| `BRANDING_SOCIAL_IMAGE_URL`     | Twenty social card         | `og:image`, `twitter:image`, 1200×630 PNG or JPG                                                                             |
| `BRANDING_SOCIAL_IMAGE_ALT`     | `BRANDING_NAME`            | `og:image:alt`, `twitter:image:alt`                                                                                          |
| `BRANDING_SOCIAL_IMAGE_WIDTH`   | none                       | `og:image:width` (e.g. `1200`)                                                                                               |
| `BRANDING_SOCIAL_IMAGE_HEIGHT`  | none                       | `og:image:height` (e.g. `630`)                                                                                               |
| `BRANDING_TWITTER_SITE`         | none                       | `twitter:site`, e.g. `@acme`                                                                                                 |
| `BRANDING_THEME_COLOR`          | `#000000`                  | `theme-color` meta and manifest `theme_color` (hex only)                                                                     |
| `BRANDING_BACKGROUND_COLOR`     | `#ffffff`                  | Manifest `background_color` (hex only)                                                                                       |

URLs may be absolute (`https://cdn.example.com/icon-512.png`) or a same-origin
path (`/images/...`). Other values (e.g. `javascript:`) are ignored. The server
makes `og:image`, `og:url` and `canonical` absolute from the request's origin.

## How it works

- `packages/twenty-shared/src/branding` holds the type, the defaults and the env parser.
- The server (`core-modules/frontend`) replaces the `Twenty Branding` block of
  `index.html` with the generated tags, embeds the branding as JSON
  (`#twenty-branding`) and serves `/manifest.json` from it.
- The front reads that JSON once (`@/branding/utils/getBranding`) for tab
  titles, the sign-in heading and the default workspace logo.
- Emails read the same variables in the server process.
- Translated strings are not changed: the word "Twenty" is swapped after
  translation, so every locale keeps working and upstream catalogs merge cleanly.

## Not covered

Strings that name Twenty the company (privacy sharing, billing, the marketplace,
AI "chat with Twenty") and cloud-only emails (billing, suspension) are left as-is.
