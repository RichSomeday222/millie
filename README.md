# Millie — Little wonders. Big discoveries.

A responsive, interactive storefront for a fictional ceramic insect blind-box brand. Built with React, TypeScript, Vite, and organized CSS. No backend, authentication, API keys, payment service, or runtime font CDN is required.

## Run locally

Use Node.js 20.19+ or 22.12+ (Node 24 is also supported).

```sh
npm install
npm run dev
```

Open the URL printed by Vite, usually **http://localhost:5173**.

```sh
npm run build
npm run preview
```

The production files are in `dist/`. For an additional **server-free preview**, open `dist/offline.html` directly in Chrome after building. It uses the same compiled app and relative local artwork/font files. Keep it beside the `assets` folder. Browser storage for this file is separate from storage for localhost or a deployed site.

## Features

- Responsive editorial hero, two asymmetric collection displays, about section, and footer.
- Collection product dialogs with species previews and working add-to-bag actions.
- Free virtual blind-box experience: select a series, animate the box opening, reveal a random species, read its fact, save it, or try again. All six moths and five beetles are available; duplicates are possible.
- An eleven-species field guide with combined collection/habitat filters, empty states, educational cards, and reference links.
- A collector’s journal with separate series, progress, discovered artwork, and mystery silhouettes.
- Shopping bag drawer with quantities, removal, subtotal, empty state, and an explicit prototype checkout endpoint.
- Bag and journal persistence in localStorage, with validation and a graceful fallback if storage is blocked.
- Native modal dialogs with keyboard dismissal, focus trapping/restoration, semantic navigation, visible focus states, labeled controls, and reduced-motion support.

Prices are illustrative ($24 per box). Social/contact buttons explain the fictional-brand context rather than linking to unrelated accounts. No order or payment is submitted.

## Brand assets

**The included artwork is replaceable prototype artwork.** Figma MCP access hit the plan limit before the original assets could be inspected or downloaded; the existing browser Figma session also reported that it was offline. The supplied plum, citron, pink, and cream palette was used. 42dot Sans Light is bundled for headings and body. The typeset wordmark falls back to Georgia until the original logo or JejuMyeongjo font is supplied.

See [the asset replacement guide](public/assets/README.md) for the asset map and instructions. `src/assets.ts` provides centralized logo, packaging, and insect paths. Set a package path to replace every CSS mockup with the original product export automatically.

## Project structure

```text
src/
  App.tsx                  Storefront sections and interactive state
  assets.ts                Central replacement slots for original artwork
  data.ts                  Species, habitats, facts, reference URLs, price
  styles.css               Brand tokens, layouts, interactions, media queries
  components/
    Artwork.tsx            Logo, botanical, and packaging components
    Modal.tsx              Accessible native-dialog wrapper
public/assets/
  brand/                   Placeholder favicon; original export destination
  insects/                 Eleven independent SVG placeholders
  README.md                Replacement instructions and provenance
scripts/
  create-offline-preview.mjs
                           Additional file-based production preview
tests/storefront.spec.ts   Desktop/mobile regression flows
vercel.json                Static Vite deployment configuration
```

## Species references and editorial notes

Each educational card links to its reference. Facts are paraphrased from the Natural History Museum, Missouri Department of Conservation, Butterflies and Moths of North America, Buglife, and other linked taxonomic references. The sunset-moth reference is a Bell Museum educational video.

“Pink Leaf Beetle” and “Yellow Flower Beetle” do not uniquely establish species identities; these cards explicitly show identity/habitat pending and give only group-level facts. Purple Owl Moth uses _Erebus albicinctus_ as a working identification, flagged for confirmation against Chosen Bugs. The stylized SVGs are artistic placeholders and must not be used to identify wild insects.

## Verification

`npm run build` runs strict TypeScript checking and the production build.

The compiled site was opened in Chrome for manual interaction and visual checks. Verified: moth reveal, saving a discovery, journal persistence after reload, adding a product, quantity/subtotal changes, bag persistence after reload, removal and empty state, prototype checkout, combined beetle/wetland filtering, Tansy Beetle details, and Escape returning focus through nested dialogs. Desktop and a 390 × 844 responsive viewport were inspected. Final layout and asset checks are described in `VERIFICATION.md`.

The environment blocked local listening ports and automated Chrome process launches, so an automated Playwright run could not execute here. The main flows were instead checked in the existing Chrome application using the compiled offline preview. To run the included regression suite on a normal local environment:

```sh
npx playwright install chromium
npm run test:e2e
```

The suite covers desktop and mobile, including bag persistence, discoveries, filters, dialogs, image loading, console errors, and horizontal overflow. Screenshots and traces are generated in `test-results/` on a local test run.

## Deploy to GitHub Pages

Live URL: **https://richsomeday222.github.io/millie/**

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys every push to `main`. In repository **Settings → Pages**, select **GitHub Actions** as the source. No keys or secrets are required. Relative asset paths support the `/millie/` project URL, Vercel, and the offline preview.

## Deploy to Vercel

Import this directory as a Git repository/project. Choose **Vite**, build command **`npm run build`**, and output directory **`dist`**. `vercel.json` already specifies these values. No environment variables are needed. Navigation uses page anchors, so no SPA rewrites are required. Alternatively deploy `dist/` to any static host.

## Formatting

```sh
npm run format
```

Fontsource fonts retain their bundled licenses in `node_modules/@fontsource/*/LICENSE`. Lucide icons are provided by `lucide-react`.
