---
title: "Strapi Dropped Its Free Plan and I Found Out I Didn't Need a CMS"
description: "In March I moved this blog to Strapi. In November I moved it back into the repository. The end of Strapi Cloud's free plan was the trigger; the real reason was scope."
publishDate: "2026-12-13T12:00:00.000Z"
updated: null
tags: ["astro", "strapi", "cms", "markdown"]
author: "Ariel Molina"
readingTime: 5
image: "../../../assets/blog/strapi-back-to-markdown.webp"
draft: false
---

In March I wrote about [how I moved this site from MDX files to Strapi](/en/blog/astro-strapi-migration). The argument was reasonable: if every post is a commit, the friction of opening a code editor ends up killing the habit of writing. That post is still up because it was a real decision, made with what I knew at the time.

Eight months later, the content went back into the repository. This post explains why. The short version: the trigger was external, but the reason wasn't.

## The Trigger

On July 21, 2026, Strapi [announced it was removing the free plan from Strapi Cloud](https://strapi.io/blog/we-re-removing-the-free-plan-from-strapi-cloud). Free projects had until September 1 to move to a paid plan; after that, they were deleted.

On August 30, two days before the deadline, I exported all the content to Markdown and saved it in the repository: 14 posts and 4 projects, each one in Spanish and English. That commit was a backup, not a decision. The decision came later.

## The Context That Decides

I have to be honest about the size of the project. This site is personal and small. It exists to add value to my portfolio, and I publish when I have something to say, with no schedule. My focus is frontend and I'm in the middle of a transition to full stack; running one more backend just for the blog is not where I want to spend my time.

With that context, the options look different.

## The Three Ways Out I Ruled Out

**Paying for Strapi Cloud.** For how often I publish, paying monthly for a CMS made no sense. The cost wasn't the problem on its own; the problem was paying for something I use a few times a year.

**Self-hosting Strapi.** That means running a server, a database, updates and backups. All of that to serve a handful of text files that rarely change.

**A CMS that stores content in git.** I tried one. There are several options that put an editing interface on top of Markdown files in the repository, and the idea is good. But for this scope it didn't give me enough: I still had the files in the repo, now with one more layer on top.

## What I Lost

Less than I expected.

Strapi gave me a visual editor and an automatic rebuild every time I published. Both helped, but neither was at the center of my workflow. My real workflow is deciding what I want to talk about, writing the post and publishing it. The bottleneck was always the first part, never the tool.

What the March post left as "what's next" never happened either: moving images to Strapi's `media` type and adding galleries. That's another sign of where my time really went.

## What I Gained

**A schema that fails before publishing.** The content lives in Astro content collections, with a zod schema in `src/content.config.ts`:

```ts
const blog = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "./src/content/blog", generateId: idFromPath }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.string(),
    updated: z.string().nullable().default(null),
    tags: z.array(z.string()).default([]),
    author: z.string(),
    readingTime: z.number().nullable().default(null),
    image: z.string(),
    draft: z.boolean().default(false),
  }),
});
```

If a post has incomplete frontmatter or a wrong type, the build fails with a message that says which field is wrong. With Strapi, content came from an API and the site trusted a TypeScript interface that nobody checked at build time.

**A check before every commit.** A husky hook runs `yarn build` on `pre-commit`. If something doesn't compile, it doesn't get into the repository.

**A deploy that no longer depends on an API.** Vercel builds the site from the repository without asking anything of an external service. In the March post I described how I had to add retries because Strapi returned 503 during the build. That problem is gone, because there's nothing left to ask.

**Content lives with the code.** A change to a post can go through a pull request, and it's versioned and backed up with git, like the rest of the site.

**Zero cost.** The repository is on GitHub's free plan and the site is on Vercel's Hobby plan.

::figure[strapi-before-after]

## How It Ended Up

The move to content collections uses Astro's `glob` loader, which reads the `.md` files in `src/content/blog/{es,en}/`. Markdown is converted to HTML with `marked`, the same library I was already using with Strapi. I evaluated Astro's native rendering, but it turns on Shiki for every code block, and Shiki adds inline styles that overrode the site's. Sticking with `marked` kept the HTML identical to what was already published.

Why `.md` and not `.mdx`, which is where it all started? Because today no post needs components. If one ever does, the path is open.

## The Full Circle

Seen from a distance, the site went from local MDX to Strapi and from Strapi to local Markdown. It looks like a return to the start, but it isn't the same: now there's a schema that validates every post and a hook that validates every commit, and before there was neither.

What I'm taking away:

- **The tool has to match the size of the project.** A CMS solves the problems of editorial teams and frequent publishing. I had neither.
- **Being able to export the content made the decision reversible.** Leaving Strapi took a backup commit and a migration. If the content had been locked in, this would be a different story.
- **A decision that changes doesn't invalidate the previous one.** The March post is still there, because it explains a decision that made sense at the time. This is the next chapter.
