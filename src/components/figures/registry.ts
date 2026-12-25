import type { AstroComponentFactory } from "astro/runtime/server/index.js";
import StrapiBeforeAfter from "./StrapiBeforeAfter.astro";
import TonalliSystemMap from "./TonalliSystemMap.astro";
import TonalliTour from "./TonalliTour.astro";

/** Figures a post can place with `::figure[id]`; each receives `lang`. */
export const figures: Record<string, AstroComponentFactory> = {
  "strapi-before-after": StrapiBeforeAfter,
  "tonalli-system-map": TonalliSystemMap,
  "tonalli-tour": TonalliTour,
};
