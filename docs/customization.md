# Customize the Flow portfolio

## Update content

| Change                                                    | File or location                                                                           |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Name, headline, introduction, experience, skills, contact | `flow-portfolio/index.html`                                                                |
| Project dialog text and destination links                 | `projects` in `flow-portfolio/app.js`                                                      |
| Credential provider, name, year, type                     | `credentials` in `flow-portfolio/app.js`                                                   |
| Journey dates and tab labels                              | `index.html` and matching `chapters` in `app.js`                                           |
| Résumé download                                           | Replace `assets/Ammar-Ahmad-Resume.pdf`; retain the filename or update both download links |
| Fonts and colors                                          | `@font-face` and `:root` in `styles.css`                                                   |
| Browser icon                                              | `assets/favicon.svg`                                                                       |
| Page title and search description                         | `<head>` in `index.html`                                                                   |

Project buttons use a `data-project` key. That key must exist in the `projects` object. Update the showcase caption, dialog, and external destination together.

Credentials are tuples in this order:

```js
["Provider", "Credential name", "Year", "Credential type"];
```

When adding a provider, add a matching filter button to `index.html`. If the total changes, update the “Show all” button text in `app.js` and the README count. Do not describe courses as professional certifications unless that is what the issuer awarded.

Journey tab indexes must correspond to the `chapters` array. Keep each tab’s `id`, `aria-controls`, and `aria-selected` relationship intact.

## Adjust motion

The canvas code is at the end of `app.js`. `draw()` controls the thread geometry, line count, colors, and stroke width. `animate()` advances the phase; the frame interval limits drawing to roughly 30 frames per second. The pointer response is intentionally small.

Preserve the reduced-motion check, manual pause control, visibility observer, and hidden-tab handling when editing the animation.

## Safe content editing

Project and credential data are authored locally and rendered using template strings. Do not pass untrusted user input or remote content into those templates without escaping or replacing them with DOM construction.

External links open with `noopener noreferrer`. The email action uses `mailto:`. Changing the contact address requires updating both the link in `index.html` and copy text in `app.js`.

## Review before committing

1. Run `node --check flow-portfolio/app.js` and `python3 scripts/check-flow.py`.
2. Check a desktop viewport and a narrow phone viewport.
3. Open and close all three project dialogs; verify Escape closes the dialog and focus returns to its trigger.
4. Filter credentials, expand the complete list, and collapse it again.
5. Navigate journey tabs with Left/Right, Home, and End.
6. Check the mobile navigation, résumé download, copy-email feedback, and email link.
7. Turn on reduced motion in the operating system and verify the hero starts paused.

The automated check validates static integrity; it is not a full accessibility audit or browser test suite.
