import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";

const assets = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/{blog,projects}/**/*.{webp,avif,png,jpg,jpeg}",
  { eager: true }
);

const BODY_WIDTHS = [480, 720, 1080, 1440];
const BODY_SIZES = "(max-width: 760px) calc(100vw - 48px), 720px";

/**
 * Optimizes a Markdown body image written as `../../../assets/...`, the same path a cover uses in the
 * frontmatter. Remote and absolute URLs return null and are left alone; a missing file fails the build.
 */
export async function optimizeBodyImage(href: string): Promise<Record<string, string> | null> {
  if (!href.startsWith(".")) return null;
  const image = assets[href.replace(/^(\.\.\/)+/, "/src/")]?.default;
  if (!image) throw new Error(`Image not found in src/assets: "${href}"`);
  const { src, srcSet, attributes } = await getImage({ src: image, widths: BODY_WIDTHS, sizes: BODY_SIZES });
  return {
    src,
    srcset: srcSet.attribute,
    sizes: BODY_SIZES,
    width: String(attributes.width),
    height: String(attributes.height),
  };
}

/** URL of the cover for link previews and structured data: 1200 px wide, or the original width if smaller. */
export async function socialImage(image: ImageMetadata): Promise<string> {
  return (await getImage({ src: image, width: Math.min(1200, image.width) })).src;
}
