# Contributing

The latest portfolio is in `flow-portfolio/`; the root React application is a separate earlier version.

Keep changes focused and explain their effect on the visitor experience. Prefer semantic HTML and native browser behavior. Preserve keyboard access, visible focus, reduced-motion behavior, and responsive layouts.

Before proposing a change:

```bash
node --check flow-portfolio/app.js
python3 scripts/check-flow.py
```

Use a pull request for significant visual or behavioral changes. Include a short description, desktop/mobile observations, and any known limitations. Verify the résumé and personal content before changing visibility or deployment settings.

See [customization](docs/customization.md) for the content map and manual interaction checks.
