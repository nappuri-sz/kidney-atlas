# Cell Atlas

An offline, interactive 3D teaching model of a bacterium. Open **`index.html`** directly in a browser with WebGL 2 enabled. No installation, build step or network connection is required.

To download: choose **Code → Download ZIP** on GitHub, extract the entire folder, then open `index.html`. Access to this private repository requires a collaborator invitation.

The controls and floating labels are in **English**. The right-hand explanation is in **Simplified Chinese**, with the corresponding English text available under **English**. Illustration credited to **Conrado Mateu** in the top-right corner; the Tsinghua emblem is included locally.

## Explore

1. **The bacterium:** the exterior of a generic rod-shaped bacterium.
2. **Inside the cell:** an envelope cutaway, preserving the internal structures. Includes a small blue circular DNA plasmid, separate from the purple chromosomal DNA.
3. **LacI represses:** a tac-type promoter, lac operator and highlighted gene on the plasmid.
4. **IPTG binds:** IPTG binds LacI before the complex moves away from operator DNA.
5. **Transcription:** a moving bubble locally unwinds and separates the plasmid's two DNA strands while bacterial RNA polymerase makes amber mRNA. The ring is not cut open, and DNA rewinds behind the enzyme.
6. **Translation:** a ribosome reads mRNA while a polypeptide grows.
7. **Protein produced:** release, ribosome recycling and an illustrative folded product.

The five induction stages are learner-paced. Select a stage or use ←/→; each motion runs once for four illustrative seconds and holds its endpoint. Pause with Ⅱ, replay with ↺, and use Back/Next in the left panel to move between induction stages. The top title and browser-tab title follow the stage or selected structure. Reduced motion shows each stage's completed state immediately.

Select a structure in the anatomy model or the right panel to focus it. Ribosome close-ups remain available through the structure selector; the main sequence goes directly from Inside the cell to LacI represses. The model is illustrative, not a molecular simulation.

## Controls

| Control | Action |
|---|---|
| Drag | Rotate the model |
| Scroll / floating − and + buttons | Zoom |
| Left navigation / ← and → | Change presentation step |
| Cutaway | Open or close the envelope cutaway |
| ↺ | Reset the current step / replay the current induction stage (retains pause preference) |
| Labels / S | Toggle labels, including all molecule labels during induction |
| Ⅱ / ▷ | Pause or resume illustrative motion |
| Space, with the model focused or in fullscreen | Pause or resume motion |
| F | Enter or leave fullscreen |
| Esc | Leave fullscreen or close the source dialog |
| Top-left / top-right panel icons | Independently hide or show the corresponding panel |
| 说明 / Explanation | Collapse only the explanation, keeping the structure menu available |
| ⓘ | Sources, limitations and keyboard help |

Anatomy fullscreen starts without labels. Click a structure to show its label; other labels and navigation remain hidden. Leaving fullscreen restores the ordinary label preference. Changing steps clears the fullscreen selection. During induction, all visible molecules carry automatic, moving labels with leader lines, even in fullscreen; Labels or S toggles them together. Clicking a molecule keeps the sequence in place. Crowded labels are repositioned instead of hidden.

## Interface behavior

- Only the top navigation and floating bottom controls remain; there is no bottom navigation bar or decorative text over the model.
- Panels slide at a **fixed width**. Their text does not shrink, rewrap or stretch during opening and closing.
- The scene fills the screen behind the glass surfaces. The focal point stays in the available space between desktop panels, without resetting zoom.
- Every canvas resize is followed by an immediate render. Removing that render causes blank frames during layout transitions.
- On narrow screens, panels start closed and open as overlays, one at a time. They leave the floating controls accessible.
- The right panel scrolls internally if necessary. The page itself stays within one viewport.
- Reduced-motion preferences disable panel and camera transitions and start molecular motion paused.
- Induction close-ups hide surrounding DNA, ribosomes and storage inclusions for clarity; anatomy views restore them. Cutaway stays open during induction. The source dialog pauses the scene while you read.

## Files

| File | Purpose |
|---|---|
| `index.html` | Accessible interface, Chinese initial explanation, English fallback, sources dialog |
| `style.css` | Minimal glass interface, fixed-width sliding panels and responsive layout |
| `app.js` | Scene, camera, selection, bilingual explanations, controls and fullscreen labels |
| `bacteria.js` | Original procedural geometry, materials, anchors and illustrative movement |
| `tsinghua.svg` | Locally included Tsinghua emblem |
| `vendor/three.js` | Three.js 0.186.1, OrbitControls and RoomEnvironment, bundled as a classic script |
| `vendor/LICENSE` | Three.js MIT license |
| `tests/browser-checks.js` | Browser regression checks for panels, translations, fullscreen selection and responsive layout |
| `AGENTS.md` / `CLAUDE.md` | Project instructions for coding agents |
| `reference/bacteria-3d-sources.md` | Biological sources and claim mapping |

Application scripts are classic JavaScript so the page works from `file://`. Three.js was bundled once with esbuild 0.27.2; editing the application does not require rebuilding it or installing packages.

## Verification

Run `node --check app.js` and `node --check bacteria.js`. For interactive checks, open the page in a browser and run `tests/browser-checks.js` through the Playwright tool's code-file option against that page. The check uses the provided `page` object and installs no project dependencies.

After editing, perform a hard refresh to avoid mixing cached scripts with updated HTML. Check desktop and narrow layouts, panel transitions, every structure, cutaway, pause, fullscreen selection and reduced motion. Also open `index.html` directly from disk to verify offline operation.

## Scientific scope

This is a **generic teaching model, not to scale and not a specific species**. It depicts a simplified Gram-positive envelope, cytoplasm, nucleoid, ribosomes, an optional plasmid, storage inclusions, fimbriae and a flagellum. Colors, counts, positions and DNA conformations are illustrative. There is no nucleus or eukaryotic organelle.

The cutaway removes part of the envelope while preserving internal objects; it is not a physical histological section. Motion is illustrative, not molecular dynamics, measured diffusion or real reaction kinetics.

The IPTG mechanism is a **direct tac/LacI expression example**, using bacterial RNA polymerase, based on E. coli expression literature. It borrows the generic cell backdrop; the envelope is not anatomically accurate E. coli. It is **not a pET/T7 cascade**: that system needs an additional T7 RNA-polymerase expression stage in common DE3 hosts. LacI supply is assumed. Basal expression can occur; IPTG lowers repression rather than guaranteeing an absolute off/on switch. Transcription and translation can overlap in bacteria but are separated here for teaching. Transport, tRNAs and translation factors are omitted, and the final fold is not a prediction of protein function.

Biology references: OpenStax, *Microbiology*, §§3.3 and 11.4; Lewis et al. (1996), DOI `10.1126/science.271.5253.1247`; Lewis (2005), DOI `10.1016/j.crvi.2005.04.004`; Rosano & Ceccarelli (2014), DOI `10.3389/fmicb.2014.00172`. The source dialog includes links, and the local source index maps claims to evidence and records assumptions. The Chinese text translates the same sourced claims.

Visual reference supplied by the user: `Drerki - 2116816239163015168.mp4` (13.7 seconds). No frames from that video are included in the presentation.
