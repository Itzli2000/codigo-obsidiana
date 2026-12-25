import type { ImageMetadata } from "astro";
import { getCollection, type CollectionEntry } from "astro:content";
import { optimizeBodyImage } from "./images";
import { assertValidSeries } from "./series";
import { Marked, Renderer, type TokenizerAndRendererExtension, type Tokens } from "marked";

function escapeAttr(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

const FIGURE_MARKER = /^::figure\[([a-z0-9-]+)\][ \t]*(?:\n+|$)/;
const FIGURE_COMMENT = /<!--figure:([a-z0-9-]+)-->\n?/;

/** Block marker `::figure[id]` on its own line; rendered as `<!--figure:id-->` for `splitFigures`. */
const figureMarker: TokenizerAndRendererExtension = {
  name: "figureMarker",
  level: "block",
  start(src) {
    return src.match(/^::figure\[/m)?.index;
  },
  tokenizer(src) {
    const match = FIGURE_MARKER.exec(src);
    if (match) return { type: "figureMarker", raw: match[0], id: match[1] };
  },
  renderer(token) {
    return `<!--figure:${token.id}-->\n`;
  },
};

type ImageToken = Tokens.Image & { optimized?: Record<string, string> | null };

const markdown = new Marked({
  async: true,
  extensions: [figureMarker],
  async walkTokens(token) {
    if (token.type === "image") (token as ImageToken).optimized = await optimizeBodyImage(token.href);
  },
  renderer: {
    image({ href, title, text, optimized }: ImageToken): string {
      const attrs = { ...(optimized ?? { src: href }), alt: text, ...(title && { title }) };
      const html = Object.entries(attrs).map(([name, value]) => `${name}="${escapeAttr(value)}"`);
      return `<img ${html.join(" ")} loading="lazy" decoding="async">`;
    },
    /** A wide table scrolls inside its own box; the box is focusable so it also scrolls with the keyboard. */
    table(token: Tokens.Table): string {
      const label = token.header.map((cell) => cell.text.replace(/[`*]/g, "")).filter(Boolean).join(", ");
      return `<div class="table-scroll" role="region" tabindex="0" aria-label="${escapeAttr(label)}">${Renderer.prototype.table.call(this, token)}</div>\n`;
    },
  },
});

/** Renders a post or project Markdown body to HTML; body images load lazily since the cover is the LCP. */
export async function renderMarkdown(body: string): Promise<string> {
  return markdown.parse(body);
}

export type BodyPart = { type: "html"; html: string } | { type: "figure"; id: string };

/** Splits rendered HTML at `<!--figure:id-->` markers; a body without markers is one html part. */
export function splitFigures(html: string): BodyPart[] {
  const pieces = html.split(FIGURE_COMMENT);
  return pieces
    .map((piece, i): BodyPart => (i % 2 === 1 ? { type: "figure", id: piece } : { type: "html", html: piece }))
    .filter((part) => part.type === "figure" || part.html !== "");
}

/** A blog post from the `blog` content collection, flattened with its locale and slug. */
export interface Post {
  slug: string;
  locale: string;
  title: string;
  description: string;
  body: string;
  publishDate: string;
  updated: string | null;
  tags: string[];
  author: string;
  readingTime: number | null;
  image: ImageMetadata;
  draft: boolean;
  /** Series the post belongs to and its place in the reading order, which may differ from the date order. */
  series?: { id: string; part: number };
}

/** A project from the `projects` content collection, flattened with its locale and slug. */
export interface Project {
  slug: string;
  locale: string;
  title: string;
  description: string;
  body: string;
  publishDate: string;
  technologies: string[];
  tags: string[];
  role: string;
  company: string;
  status: string;
  image: ImageMetadata;
  showInAbout: boolean;
}

function splitId(id: string): { locale: string; slug: string } {
  const [locale, ...rest] = id.split("/");
  return { locale, slug: rest.join("/") };
}

function byPublishDateDesc(
  a: { publishDate: string; slug: string },
  b: { publishDate: string; slug: string }
): number {
  const byDate = new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime();
  return byDate !== 0 ? byDate : b.slug.localeCompare(a.slug);
}

function toPost(entry: CollectionEntry<"blog">): Post {
  return { ...splitId(entry.id), ...entry.data, body: entry.body ?? "" };
}

function toProject(entry: CollectionEntry<"projects">): Project {
  return { ...splitId(entry.id), ...entry.data, body: entry.body ?? "" };
}

export async function getBlogPosts(
  locale: string,
  options: { excludeDrafts?: boolean } = {}
): Promise<Post[]> {
  const excludeDrafts = options.excludeDrafts !== false;
  const [entries, series] = await Promise.all([getCollection("blog"), getCollection("series")]);
  const posts = entries.map(toPost);
  assertValidSeries(posts, new Set(series.map(({ id }) => id)));
  return posts
    .filter((p) => p.locale === locale && (!excludeDrafts || !p.draft))
    .sort(byPublishDateDesc);
}

export async function getBlogPost(locale: string, slug: string): Promise<Post | null> {
  const posts = await getBlogPosts(locale, { excludeDrafts: false });
  return posts.find((p) => p.slug === slug) ?? null;
}

export async function getProjects(
  locale: string,
  options: { showInAboutOnly?: boolean } = {}
): Promise<Project[]> {
  const entries = await getCollection("projects");
  return entries
    .map(toProject)
    .filter((p) => p.locale === locale && (!options.showInAboutOnly || p.showInAbout))
    .sort(byPublishDateDesc);
}

export async function getProject(locale: string, slug: string): Promise<Project | null> {
  const projects = await getProjects(locale);
  return projects.find((p) => p.slug === slug) ?? null;
}
