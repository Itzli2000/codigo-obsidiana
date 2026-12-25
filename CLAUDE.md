# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

| Command | Purpose |
|---------|---------|
| `yarn install` | Install dependencies (needs `GITHUB_TOKEN` for the private `@codigo-obsidiana` scope) |
| `yarn dev` | Start local development server at `localhost:4321` |
| `yarn build` | Build production site to `./dist/` directory |
| `yarn preview` | Preview the built site locally |
| `yarn astro ...` | Run Astro CLI commands (`astro check`, `astro add`, ...) |

Releases are not a `yarn` script: they use the global `release-cli` (see "Release Management").

**Important**: Always run `yarn build` before committing - the pre-commit hook enforces this automatically.

## Architecture Overview

This is a **bilingual Astro static site** (English/Spanish) with the following key architectural patterns:

### Content Architecture
- **Bilingual Content Collections**: `/src/content/blog/{en,es}/` and `/src/content/projects/{en,es}/`
- **I18n Structure**: Language-specific routing (`/pages/en/`, `/pages/es/`) with centralized translations in `/src/i18n/languages/`
- **Content Types**: Blog posts and projects are Markdown files with Zod-validated frontmatter (`src/content.config.ts`), read through `src/lib/content.ts`. There is no CMS (Strapi was removed in v3.3).
- **Images**: covers and Markdown body images live in `src/assets/blog/` and `src/assets/projects/`, and enter the repo in the same PR as their post (the repo is public). Both are written as a path relative to the `.md` (`../../../assets/blog/<post>.webp`): the cover in `image`, body images as `![alt](path)`. Astro optimizes them and a missing file fails the build. Commit only the final version, as WebP. Vercel Blob (`src/constants/cdn.ts`) is only for files that do not belong in Git: the CV and videos.
- **RSS**: `src/pages/[lang]/rss.xml.ts` builds `/es/rss.xml` and `/en/rss.xml` from the same collection (drafts excluded); `MainLayout` links the current language's feed in `<head>` and the footer.
- **Slugs**: the file name is the slug; `en` and `es` files must share it. Posts are sorted by `publishDate` desc, so give same-day posts different times to fix their order.
- **Series**: a post joins a series with `series: { id: "<id>", part: <n> }`, the same in `es` and `en`; name and description live in `src/content/series/{lang}/<id>.json`. `part` is the reading order and may differ from the dates. The blog list folds a series into one entry from 2 published parts on, and drafts are never announced or linked. The build fails on an unknown series, a repeated part or a mismatch between languages (`src/lib/series.ts`).

### Component Organization
- **Feature-based Components**: Organized by purpose (`/components/home/`, `/components/about/`, `/components/Navigation/`)
- **Framework Split**: Astro components for static content, React components in `/components/react/` for interactivity

### Design System Integration
- **Custom Tokens**: Uses `@codigo-obsidiana/design-tokens` package (private GitHub registry)
- **Theme System**: DaisyUI themes (`obsidiana-light`, `obsidiana-dark`) with CSS custom properties
- **Brand Colors**: come from `@codigo-obsidiana/design-tokens` (OKLCH), mapped in `src/styles/global.css`; don't hardcode hex values. Cool gray-blue bases (hue ~261, `--color-base-100/200`), obsidian-orange accent (`--color-accent`, `oklch(70.3% 0.16 35)`; light theme uses `#f0623f` for large display italics), blues for primary/secondary (`oklch(72.6% 0.21 245)` / `oklch(78.3% 0.22 246)`).
- **Text-safe colors**: small orange text uses `--color-accent-text`, labels use `--color-muted`, and filled CTAs use `--color-cta` (terracotta `#b0391b` with white text in light, orange with dark ink in dark). Every text color must pass 4.5:1 on all three base surfaces.
- **Typography**: Fraunces (headlines), Inter (body), JetBrains Mono (code and labels), self-hosted via `@fontsource-variable/*`

### Technical Stack
- **Astro 5.17**: Static site generator with React integration
- **Tailwind CSS 4**: Utility-first styling with DaisyUI components
- **React 19**: Interactive components with selective hydration
- **TypeScript**: Strict configuration throughout

## Development Patterns

### Adding Content
- Blog posts: Create `.md` files in `/src/content/blog/{lang}/`
- Projects: Create `.md` files in `/src/content/projects/{lang}/`
- Always include both English and Spanish versions
- Use frontmatter schema defined in `/src/content.config.ts`

### Component Development
- Follow existing component structure and naming conventions
- Use Astro components for static content, React for interactivity
- Leverage existing design tokens and theme system

### Internationalization
- Add translations to `/src/i18n/languages/{lang}.json`
- Use the existing i18n utilities from `/src/i18n/`
- Follow language-specific routing patterns in `/pages/`

### Release Management

Releases use the globally installed `release-cli` (pnpm global, `~/Library/pnpm/release-cli`; source in `factorai-libs/packages/release-cli`). The old `scripts/prepare-release.js` and its `yarn prepare-release:*` scripts were removed on purpose: do not reintroduce them.

There is no `develop` branch: every change goes from its own branch to `main` in one PR.

1. Create the branch from an up-to-date `main`.
2. Review it locally with `yarn build` and `yarn preview --host` (`--host` also opens it to a phone on the same network). `vercel.json` (`git.deploymentEnabled`) only deploys `main`, so branches get no preview.
3. If the change needs a new version (a post, a feature, a fix), finish the branch with everything committed and run `release-cli` (0.3.0 or later) from it: a dry run first, then the same command with `-x --ci`.

   ```bash
   release-cli release --type <patch|minor|major> --current-branch
   release-cli release --type <patch|minor|major> --current-branch -x --ci
   ```

   It bumps `package.json`, updates `CHANGELOG.md`, commits `chore(release): codigo-obsidiana@<version>`, pushes and opens the PR to `main`. Documentation or configuration alone needs no version: push and open the PR by hand.
4. Any uncommitted or untracked file blocks the release: keep local-only files in `.git/info/exclude`.
5. Merge the PR to `main` (merge commit, not squash). Vercel deploys production (`www.codigo-obsidiana.dev`).
6. When the version is new, `.github/workflows/release.yml` creates the tag and the GitHub release `vX.Y.Z` on that merge commit, with the notes from `CHANGELOG.md`. Do not create them by hand; if its run fails, fix it before the next merge to `main`. The logic is in `codigo-obsidiana/toolkit` (`release-on-main.yml`).

Commits and PRs in this repo follow Conventional Commits and carry no AI attribution trailers.

## Package Management
- Uses Yarn with private GitHub registry for `@codigo-obsidiana` scope
- GitHub token required for accessing private design tokens package
- Dependencies are locked to specific versions for stability