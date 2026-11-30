# Deploy the Flow portfolio

The standalone website is the complete contents of `flow-portfolio/`. It can be served by a static host. There are no runtime dependencies, API keys, database migrations, or build steps.

## Hosting settings

| Setting               | Value                                                                                                        |
| --------------------- | ------------------------------------------------------------------------------------------------------------ |
| Application directory | `flow-portfolio`                                                                                             |
| Framework preset      | Static / Other                                                                                               |
| Build command         | None                                                                                                         |
| Published directory   | `flow-portfolio` from the repository root, or `.` when the host’s root directory is already `flow-portfolio` |
| Entry point           | `index.html`                                                                                                 |

Upload or publish the directory as a unit so relative CSS, JavaScript, font, and résumé paths stay intact. Serve the site over HTTPS to support the clipboard action reliably. No SPA fallback is needed: navigation uses sections on one page.

Do not use the root `npm run build` to deploy this version. That command belongs to the existing React/Vite application.

## Existing private preview

The portfolio was prepared for owner-only hosting at:

https://ammar-ahmad-flow-portfolio.alluringfern.chatgpt.site

GitHub commits in this repository do not automatically update that Sites deployment. Its private publishing configuration is managed separately and is not included in this source export.

The GitHub workflow included here checks source integrity only. It does not publish the website, change repository visibility, or configure GitHub Pages.

## Before public hosting

Review the résumé, email address, profile links, project claims, and credential names. Decide explicitly whether the portfolio should be public. A private source repository does not guarantee a private deployed website; configure access at the hosting provider.

Certificate verification links and real project screenshots can be added when available. Current previews are labeled interface illustrations.
