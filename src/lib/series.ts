import { getCollection } from "astro:content";
import type { Post } from "./content";

/** Name and description of a series in one locale, from `src/content/series/{lang}/<id>.json`. */
export interface Series {
  id: string;
  name: string;
  description: string;
}

/** One entry of the blog list: a single post, or a series with its published parts in reading order. */
export type ListEntry =
  | { type: "post"; post: Post }
  | { type: "series"; id: string; parts: Post[]; newest: Post };

/** With fewer published parts a series is listed as a normal post with a label. */
const MIN_PARTS_TO_GROUP = 2;

export async function getSeries(locale: string): Promise<Map<string, Series>> {
  const entries = await getCollection("series", ({ id }) => id.startsWith(`${locale}/`));
  return new Map(
    entries.map((entry) => {
      const id = entry.id.slice(locale.length + 1);
      return [id, { id, ...entry.data }];
    })
  );
}

/** Parts of a series among `posts`, in reading order. Pass published posts only: the result is shown to readers. */
export function seriesParts(posts: Post[], id: string): Post[] {
  return posts
    .filter((post) => post.series?.id === id)
    .sort((a, b) => a.series!.part - b.series!.part);
}

/** Closest published parts before and after `part`; a missing part is skipped. */
export function adjacentParts(parts: Post[], part: number): { previous?: Post; next?: Post } {
  return {
    previous: parts.filter((post) => post.series!.part < part).at(-1),
    next: parts.find((post) => post.series!.part > part),
  };
}

/** Folds each series into one entry, placed at its newest part. `posts` must be sorted newest first. */
export function groupBySeries(posts: Post[]): ListEntry[] {
  const seen = new Set<string>();
  const entries: ListEntry[] = [];
  for (const post of posts) {
    const id = post.series?.id;
    const parts = id ? seriesParts(posts, id) : [];
    if (!id || parts.length < MIN_PARTS_TO_GROUP) {
      entries.push({ type: "post", post });
    } else if (!seen.has(id)) {
      seen.add(id);
      entries.push({ type: "series", id, parts, newest: post });
    }
  }
  return entries;
}

/** Row label: "Rebrand 2026 · part 3" for a part of a series, the first tag otherwise. */
export function postLabel(post: Post, series: Map<string, Series>, partWord: string): string | undefined {
  if (!post.series) return post.tags[0];
  return `${series.get(post.series.id)!.name} · ${partWord} ${post.series.part}`;
}

/** Keeps only the newest part of each series. `posts` must be sorted newest first. */
export function newestPerSeries(posts: Post[]): Post[] {
  const seen = new Set<string>();
  return posts.filter((post) => {
    if (!post.series) return true;
    if (seen.has(post.series.id)) return false;
    seen.add(post.series.id);
    return true;
  });
}

/** Fails the build when a series is unknown, repeats a part or differs between locales. */
export function assertValidSeries(posts: Post[], seriesIds: Set<string>): void {
  const partOwner = new Map<string, string>();
  const bySlug = new Map<string, Post[]>();
  for (const post of posts) {
    bySlug.set(post.slug, [...(bySlug.get(post.slug) ?? []), post]);
    if (!post.series) continue;
    const { id, part } = post.series;
    const file = `blog/${post.locale}/${post.slug}`;
    if (!seriesIds.has(`${post.locale}/${id}`)) {
      throw new Error(`${file}: series "${id}" has no src/content/series/${post.locale}/${id}.json`);
    }
    const key = `${post.locale}/${id}/${part}`;
    const owner = partOwner.get(key);
    if (owner) throw new Error(`${file}: part ${part} of series "${id}" is already ${owner}`);
    partOwner.set(key, file);
  }
  for (const [slug, versions] of bySlug) {
    const values = new Set(versions.map(({ series }) => (series ? `${series.id} ${series.part}` : "none")));
    if (values.size > 1) {
      throw new Error(`blog/*/${slug}: "series" must be the same in every language (${[...values].join(" / ")})`);
    }
  }
}
