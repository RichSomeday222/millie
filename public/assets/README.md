# Millie artwork replacement guide

The original Figma artwork could not be retrieved: the connected Figma MCP returned a plan rate limit, and the open Figma browser session was offline. Every included insect SVG, botanical drawing, package mockup, favicon, and typeset wordmark is a **prototype placeholder**, not an export or reconstruction of the original brand. No stock photography is used. These stylized illustrations are not scientific identification plates.

## Asset map

Edit `src/assets.ts` to replace assets centrally. Use public paths beginning with `./assets/`.

| File stem | Collectible              |
| --------- | ------------------------ |
| comet     | Comet Moth               |
| luna      | Luna Moth                |
| rosy      | Rosy Maple Moth          |
| leopard   | Giant Leopard Moth       |
| owl       | Purple Owl Moth          |
| sunset    | Madagascan Sunset Moth   |
| pink      | Pink Leaf Beetle         |
| hercules  | Eastern Hercules Beetle  |
| imperial  | Imperial Tortoise Beetle |
| yellow    | Yellow Flower Beetle     |
| tansy     | Tansy Beetle             |

### Insects

1. Export each original insect from Figma as a transparent SVG or PNG. Preserve the illustration's aspect ratio and trim excess transparent padding consistently.
2. Place exports in `public/assets/insects/`.
3. Either overwrite the matching SVG above, or change its entry in `insectAssets` in `src/assets.ts` to point at a PNG/WebP/SVG.
4. A single change updates its hero appearance, packaging placeholder, species card, journal, and collection previews. Images use `object-fit: contain` so the artwork is not cropped. Check padding visually when replacing the 400 × 310 placeholders.

### Logo

Export the actual Millie logo to `public/assets/brand/logo.svg`, then set `brandAssets.logo` to `./assets/brand/logo.svg`. This replaces the header, footer, and about-section wordmarks. The text on the placeholder packages is separate; use original package exports to replace it.

### Packaging

Export a complete transparent product/package mockup (with perspective already in the image), preferably at least 800px high. Add it as `brand/moth-package.png` or `brand/beetle-package.png`. Set the corresponding `brandAssets.packaging` entry. The `Package` component automatically uses the export everywhere instead of the CSS mockup. Adjust the `.package-export` wrapper rotation if the exported perspective already includes a tilt. Keep its existing layout classes and the unboxing button wrapper.

### Botanicals and paper

The `Botanical` component in `src/components/Artwork.tsx` is a replaceable line-art placeholder. Replace its SVG with an image of the original artwork while retaining `className` and `aria-hidden` for decorative use. The paper grain is CSS-generated in `src/styles.css`; replace that background with the original texture as needed.

### Fonts

42dot Sans Light and Regular are self-hosted from Fontsource and are used for headings and body. Cormorant Garamond is used for field-journal annotations and small editorial accents. The logo currently falls back to Georgia because an original JejuMyeongjo font/logo export was unavailable. For licensed font files, add `public/assets/fonts/JejuMyeongjo.woff2` and declare an `@font-face` with `font-family: 'JejuMyeongjo'`.

## Reference

Original brand file: https://www.figma.com/design/Tq37hYw5rYxxdsndSL7fpu/Visual-Design-Final?node-id=54-26

Inspect Moodboard/Research – Millie, Chosen Bugs, Working Designs, and Design System when access is restored. Prioritize the exact source colors and assets over the approximate placeholders. Verify species identities against Chosen Bugs before changing the field-guide facts.
