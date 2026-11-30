<div align="center">
  <img src="docs/portfolio-banner.svg" alt="Ammar Ahmad — Thoughtful software. Reliable systems." width="100%" />
  <h1>Ammar Ahmad · Engineering Portfolio</h1>
  <p>A personal portfolio connecting software development, cloud infrastructure, and the journey behind the work.</p>
  <p><a href="flow-portfolio/">Explore the source</a> · <a href="docs/customization.md">Customize</a> · <a href="docs/deployment.md">Deploy</a> · <a href="https://github.com/Ammar1Ahmad">GitHub profile</a></p>
</div>

## The Flow portfolio

The latest design lives in **[`flow-portfolio/`](flow-portfolio/)**. It is a complete, standalone website built with semantic HTML, CSS, and vanilla JavaScript. The petrol and seafoam palette, Manrope typography, and procedural canvas background carry the visual identity without a frontend framework or animation library.

[Open the private hosted preview](https://ammar-ahmad-flow-portfolio.alluringfern.chatgpt.site) — owner access is required. This is not a public demo.

The existing React/Vite application remains at the repository root. The two versions are independent: running the root `npm run dev` starts the earlier application, not the Flow portfolio.

## What’s inside

| Experience            | Implementation                                                            |
| --------------------- | ------------------------------------------------------------------------- |
| Animated introduction | A slow, pointer-responsive canvas thread field with pause/play control    |
| Selected work         | MedCloudAI, CloudOps AI, and DevOpsCloudAI with project detail dialogs    |
| Experience            | Expandable DigiCoders and YBI Foundation internship entries               |
| Credentials           | 12 certifications and courses, filterable by provider                     |
| Skills                | Application development, cloud operations, data, and CS foundations       |
| Personal journey      | Keyboard-accessible chapter tabs covering 2022–2026                       |
| Research & practice   | Publication link, LeetCode achievements, and HackerRank profile           |
| Contact               | Email composition, copy-email feedback, social links, and résumé download |

## Run locally

No package installation or build step is needed for the Flow version. From the repository root:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory flow-portfolio
```

Open **http://localhost:8000**. Use a local server rather than opening the HTML with a `file://` URL. The clipboard feature requires a secure context; localhost is supported by modern browsers.

Run the source checks with Node.js and Python 3:

```bash
node --check flow-portfolio/app.js
python3 scripts/check-flow.py
```

For the earlier React/Vite application:

```bash
npm ci
npm run dev
```

## Source map

| Path                                                     | Purpose                                                                |
| -------------------------------------------------------- | ---------------------------------------------------------------------- |
| [`flow-portfolio/index.html`](flow-portfolio/index.html) | Page sections, content, metadata, and accessible controls              |
| [`flow-portfolio/styles.css`](flow-portfolio/styles.css) | Design tokens, layout, responsive rules, and focus states              |
| [`flow-portfolio/app.js`](flow-portfolio/app.js)         | Projects, credentials, journey, dialogs, navigation, and canvas motion |
| [`flow-portfolio/assets/`](flow-portfolio/assets/)       | Résumé, favicon, self-hosted fonts, and font license                   |
| [`docs/customization.md`](docs/customization.md)         | Where and how to update the portfolio                                  |
| [`docs/deployment.md`](docs/deployment.md)               | Static hosting and access considerations                               |
| [`scripts/check-flow.py`](scripts/check-flow.py)         | Internal links, references, metadata, and asset integrity checks       |
| [`src/`](src/)                                           | Existing React/TypeScript application                                  |

## Design & accessibility

| Token   | Value     | Use                                    |
| ------- | --------- | -------------------------------------- |
| Petrol  | `#103C42` | Hero, navigation, contact section      |
| Paper   | `#F7F8F4` | Main reading surface                   |
| Ink     | `#183E42` | Primary text                           |
| Seafoam | `#CEE3DA` | Supporting surfaces                    |
| Mint    | `#A6D7C7` | Canvas threads and interaction accents |
| Coral   | `#E8A18D` | A single accent thread                 |

Motion respects `prefers-reduced-motion`, stops when the hero is offscreen or the tab is hidden, and can be paused manually. The site includes visible keyboard focus, a skip link, native dialogs, semantic disclosures, and arrow-key navigation for the journey tabs.

## Content notes

- Professional experience, education, credentials, and achievements are based on the supplied CV. Personal project descriptions also draw on the portfolio brief.
- The project interface previews are **illustrations**, not screenshots or live production metrics.
- AWS Cloud Practitioner Essentials is identified as a training course, not an AWS certification.
- Certificate verification URLs were not supplied; the interface does not invent them.
- The contact button opens the visitor’s email application. There is no backend form submission or hidden message delivery.
- The included résumé contains personal contact details. Review it before making this repository or any deployment public.

## Documentation

[Customization](docs/customization.md) · [Deployment](docs/deployment.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md) · [Third-party notices](THIRD_PARTY_NOTICES.md)

No repository-wide open-source license has been selected. The bundled Manrope font retains its SIL Open Font License; personal content and third-party assets are not implicitly relicensed.
