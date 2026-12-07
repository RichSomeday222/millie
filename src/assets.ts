import type { Category } from "./data";
/** Replace these paths with original, locally exported Figma assets. */
export const brandAssets: {
  logo: string | null;
  packaging: Record<Category, string | null>;
} = {
  logo: null,
  packaging: { Moth: null, Beetle: null },
};
export const insectAssets: Record<string, string> = Object.fromEntries(
  [
    "comet",
    "luna",
    "rosy",
    "leopard",
    "owl",
    "sunset",
    "pink",
    "hercules",
    "imperial",
    "yellow",
    "tansy",
  ].map((id) => [id, `./assets/insects/${id}.svg`]),
);
