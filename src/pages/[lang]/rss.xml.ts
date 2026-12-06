import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getBlogPosts } from "../../lib/content";
import { useTranslations } from "../../i18n/utils";

export function getStaticPaths() {
  return [{ params: { lang: "es" } }, { params: { lang: "en" } }];
}

export async function GET(context: APIContext) {
  const lang = context.params.lang as "es" | "en";
  const t = useTranslations(lang);
  const posts = await getBlogPosts(lang);

  return rss({
    title: `${t("blog.title")} | Código Obsidiana`,
    description: t("blog.subtitle"),
    site: new URL(`/${lang}/blog`, context.site).href,
    trailingSlash: false,
    customData: `<language>${lang === "es" ? "es-MX" : "en-US"}</language>`,
    items: posts.map((post) => ({
      title: post.title,
      description: post.description,
      link: `/${lang}/blog/${post.slug}`,
      pubDate: new Date(post.publishDate),
    })),
  });
}
