import type { AstroComponentFactory } from "astro/runtime/server/index.js";
import StrapiBeforeAfter from "./StrapiBeforeAfter.astro";

/** Figures a post can place with `::figure[id]`; each receives `lang`. */
export const figures: Record<string, AstroComponentFactory> = {
  "strapi-before-after": StrapiBeforeAfter,
};
