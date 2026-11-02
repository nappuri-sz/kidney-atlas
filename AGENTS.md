# Cell Atlas — agent instructions

Scope: this directory and its descendants. Read `README.md` for the current interface and file map. This repository is private; keep private recordings and unrelated personal files out of commits.

## Product
- Offline, no-build 3D biology presentation; `index.html` must work from `file://`.
- English navigation and model labels. Simplified Chinese explanations in the right panel, with English available in its disclosure.
- Keep the interface minimal: one top bar, slim step rows, floating bottom controls. Do not restore the footer navigation or decorative viewport captions.
- Keep the Tsinghua emblem and “Illustration by Conrado Mateu” attribution. Left toggle at the far left; right toggle at the far right.
- The right explanation collapses independently of the entire structure panel.

## Implementation
- Use existing classic scripts and locally bundled Three.js. No frameworks, package manager, network assets or new runtime dependencies.
- Geometry lives in `bacteria.js`; presentation state, text and camera behavior live in `app.js`; layout lives in `style.css`.
- When adding a selectable part, update geometry, palette, anchor, English and Chinese descriptions, labels, interior-label gating, structure buttons and compact selector.
- Trace biological claims to `reference/bacteria-3d-sources.md`. Preserve qualifications: generic specimen, optional features, schematic geometry, not to scale.
- The plasmid is small, blue, closed and separate from chromosomal DNA. Keep internal geometry inside the cytoplasm and avoid overlaps that obscure it.

## Load-bearing interaction rules
- Panels must slide at a fixed width. Never animate their content width or scale: it makes text reflow during collapse.
- Preserve user zoom on panel changes. Camera projection centers the subject in the available desktop area; the full-screen canvas supplies the glass backdrop.
- `renderer.setSize()` clears the drawing buffer. Render immediately in the resize observer to prevent blank frames.
- Hidden panels must be inert, with correct `aria-expanded` and accessible button labels. Narrow layouts open only one overlay at a time.
- Fullscreen hides chrome. Anatomy views show only the clicked structure's tag; induction views automatically label every visible molecule. Labels / S toggles induction labels, including fullscreen. Preserve the label preference on exit.
- Respect reduced motion and retain keyboard controls, source access and error messages.
- Removing a DOM control also requires removing its JS lookups and listeners.

## Checks and delivery
- Run `node --check app.js` and `node --check bacteria.js`.
- Run `tests/browser-checks.js` with Playwright's code-file tool against the open page; inspect desktop and mobile screenshots.
- Check mid-transition panel width/text layout, fullscreen clicks, Chinese/English text, no console errors, and direct `file://` loading.
- Keep browser artifacts in ignored `.playwright-mcp/`; private recordings and generated transcripts belong in ignored `scratch/`, not the presentation.
- Do not overwrite unrelated changes. Update README when controls or behavior change.
