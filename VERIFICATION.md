# Verification

## Build and source checks

- Strict TypeScript compilation and optimized Vite production build: passed.
- Prettier source-format check: passed.
- Playwright configuration and test discovery: passed (8 cases across desktop and mobile).
- Dependency installation audit: zero reported vulnerabilities at install time.
- All eleven local illustration SVGs are nonempty and XML-parseable.
- Production output contains local fonts, artwork, favicon, index.html, and offline.html.

## Browser checks performed

The compiled app was loaded into the existing Chrome application using its server-free preview. Desktop presentation was inspected at approximately 1098 CSS pixels wide. Responsive presentation was inspected at 390 × 844.

- Hero artwork, box mockups, local fonts, and responsive collection layouts render.
- Moth blind box opens with animation and reveals a species, including a fact and habitat.
- Saving a discovered moth updates the journal, nav count, progress, and collected specimen state.
- Journal progress survives a page reload.
- Add-to-bag creates the product; increasing quantity updates subtotal from $24 to $48.
- Bag quantity survives reload; removing the product shows the empty-bag state.
- Checkout opens a clear fictional-store endpoint, without requesting payment details.
- Escape closes the nested checkout dialog and returns focus to its bag trigger.
- Combined Beetles + Wetland filters show only the Tansy Beetle.
- The Tansy Beetle species card displays habitat, region, fact, and reference link.
- Mobile menu opens, navigates to Discover, and closes.
- Final offline-preview console displayed no JavaScript/runtime or asset-load errors. The first temporary file-preview wrapper had a favicon path error, corrected in the delivered offline generator.

## Environment limits

Starting Vite was blocked with `listen EPERM` on both 0.0.0.0 and 127.0.0.1. A request for escalated execution was automatically rejected by the environment policy. Automated Playwright Chrome launch also failed under the host restrictions. Consequently the automated suite was **not run**; listing the tests is not an execution pass. Manual checks used the existing Chrome application instead.

For a full local regression run outside this restricted environment:

```sh
npx playwright install chromium
npm run test:e2e
```

## Asset and factual limitations

The Figma MCP returned a plan-limit error before design context or artwork could be fetched. The already open browser Figma session reported that it was offline. All visual placeholders are identified in `public/assets/README.md` and centralized in `src/assets.ts` for replacement. Original brand fidelity cannot be verified until the source exports are available.

Pink Leaf Beetle and Yellow Flower Beetle require confirmation of species identities. Their cards say so explicitly, leave habitat/region unconfirmed, and use only group-level information. Purple Owl Moth has a flagged working taxonomic identification. Illustration geometry and colors are artistic placeholders.
