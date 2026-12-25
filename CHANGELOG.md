# Changelog

## [3.8.0] - 2026-12-25

### Bug Fixes

- **home**: leave only the Tonalli series in the now section (0b27ec3)
- **blog**: show numbers and bullets in post lists (673dbe3)

### Features

- **blog**: add the second post of the Tonalli series (1e686b8)
- **figures**: add the Tonalli source rules (6c1c371)


## [3.7.0] - 2026-12-25

### Features

- **home**: announce the Tonalli series in the now section (2e31bb6)
- **blog**: add the first post of the Tonalli series (ce5e13b)
- **figures**: add the Tonalli tour and system map (946a0c4)


## [3.6.2] - 2026-12-25

### Bug Fixes

- **prose**: keep wide tables inside the page on phones (2ea2764)


## [3.6.1] - 2026-12-25

### Code Refactoring

- **content**: move images from Vercel Blob into the repo (6bbd453)


## [3.6.0] - 2026-12-24

### Bug Fixes

- **blog**: align the parts count with the other rows (f440295)

### Features

- **blog**: add a series filter once there are two series (0d10d0c)
- **blog**: group posts into series (06c8e4a)

### Chores

- drop develop and release from one PR to main (ce5ea9f)


## [3.5.1] - 2026-12-23

### CI

- publish the tag and release when a new version reaches main (eaf8ca4)


## [3.5.0] - 2026-12-13

### Features

- **blog**: set the cover of the Strapi post (cd21de2)
- **blog**: add the English version of the Strapi post (44e61f3)
- **blog**: publish the Strapi post on develop (922276c)
- **blog**: add figure components and the Strapi post draft (ce494f4)

### Chores

- **vercel**: deploy only main and develop (39c35f2)


## [3.4.0] - 2026-12-06

### Documentation

- describe brand colors from design tokens instead of old hex values (48e70af)

### Chores

- **tooling**: retire prepare-release script for release-cli (85f2e6b)

### Features

- **blog**: add RSS feeds per language (badfef4)

### 3.3.0 (2026-11-23)

##### Build System / Dependencies

* **deps:**  adopt @codigo-obsidiana/design-tokens 2.1.0 tokens (9b5696ca)

##### Chores

*  remove orphaned 3D models from public/assets/model (849320df)
*  backup Strapi content as Markdown before Cloud instance deletion (e265d52d)

##### New Features

* **ui:**  terracotta primary CTA through a shared --color-cta token (7a007b22)
* **about:**  collapse older roles into native disclosures (1ad41f1d)
* **projects:**  add cover images to project cards and avoid empty grid cells (7a53795c)
* **content:**  read blog and projects from Markdown content collections (f5ed6dcb)

##### Bug Fixes

* **ui:**  spacing, alignment, transitions and design-token cleanup (41e09bb6)
* **ux:**  consistent focus, skip link, filters, 404 and es/en copy (016dc602)
* **a11y:**
  *  mobile menu, language switcher, contact layout and search focus (d510fcc0)
  *  unify contrast with muted and text-safe accent tokens (435dc207)
  *  raise light-theme contrast for accent text and muted labels (a80ec085)
  *  remove nested main and fix footer heading order (e7f301a4)
  *  meet AA contrast on home and projects in the light theme (097d4b48)
* **theme:**  apply color scheme before first paint and stop toggle bugs (951e44b2)
* **i18n:**  ship the custom root redirect instead of Astro's 2s refresh (a31dc2fe)
* **contact:**  promise a 48-hour reply and raise form contrast (8d3a530a)
* **about:**  raise light-theme contrast and make the CV link download (84376692)
* **content:**  drop duplicate titles and covers from Markdown bodies (221e2b6f)
* **home:**  stack latest notes on phones, soften dark hero watermark, tighten Now spacing (11596900)

##### Other Changes

* **about:**
  *  point the CV download to CV_Ariel_Molina_2026.pdf (456eabeb)
  *  align experience timeline with LinkedIn (22172ff5)

##### Performance Improvements

* **fonts:**  self-host Fraunces, Inter and JetBrains Mono (576d412f)
* **content:**  serve responsive cover images and lazy-load body images (5eccaa34)

##### Refactors

* **about,contact:**  use the shared accent and muted color tokens (498e3553)

# Changelog

## [3.2.0] - 2026-04-19

### Features

- **strapi**: add error handling to fetchBlogPosts and fetchProjects functions (445bbb0)
- **hero**: adjust hero stats layout and increase max-width (faf188e)
- **about**: remove portrait placeholder from ProfileCard (19a4e57)
- **home**: remove portrait placeholder, single-column hero layout (b6ce4d2)
- **ux**: remove 3D avatar and FIG diagrams (5bc702e)
- **contact**: editorial redesign — hero, form, avatar layout (0c8e705)
- **projects**: editorial redesign — listing and project detail (205a6a3)
- **blog**: editorial redesign — listing and post detail (d6f29e5)
- **about**: editorial redesign — sequential full-width sections (eaafce3)
- **home**: editorial redesign — hero, sections, avatar fix (e9d07c6)
- **design**: adopt editorial design system — Fraunces + JetBrains Mono (f76a112)

### Chores

- remove orphaned components (7cf1421)
- remove 3D avatar components and Three.js dependencies (366daf0)


## [3.1.0] - 2026-04-07

### Features

- **about**: update profile to Staff Frontend Engineer with latest CV data (644b6e1)
- **cms**: migrate content to Strapi headless CMS (024323e)

### Chores

- **release**: codigo-obsidiana@3.0.0 (9b11c91)
- **cms**: remove deprecated local MDX content and content.config (d612d63)

### Bug Fixes

- **redirect**: replace JS-only redirect with meta refresh and hreflang SEO tags (5e21f1b)
- **cms**: retry Strapi requests on 5xx errors during build (39ed0de)


## [3.0.0] - 2026-03-26

### Bug Fixes

- **redirect**: replace JS-only redirect with meta refresh and hreflang SEO tags (5e21f1b)
- **cms**: retry Strapi requests on 5xx errors during build (39ed0de)

### Chores

- **cms**: remove deprecated local MDX content and content.config (d612d63)

### Features

- **cms**: migrate content to Strapi headless CMS (024323e)

### 2.13.0 (2026-02-22)

##### Build System / Dependencies

* **deps:**  update Astro and related dependencies (c41fc7a0)

##### Chores

* **assets:**  update open graph image (62929d02)

##### New Features

*  add 404 page, implement hreflang, and add article schema to blog posts (8d45e253)

##### Performance Improvements

*  improve site performance with scoped CSS transitions, prefetching, and lazy hydration for canvas components (09f1550a)

##### Refactors

* **i18n:**  consolidate language-specific routes and content fetching into dynamic paths. (21e4ee90)
* **image:**  migrate image tags to Astro Image component and configure image domains (f066c3e9)

### 2.12.0 (2025-07-19)

##### Refactors

* **Projects:**  sort projects by publish date for improved display (061b5bd1)

### 2.11.0 (2025-07-19)

##### Documentation Changes

*  add CLAUDE.md for development guidance (4b03b71e)

##### New Features

* **Projects:**  add showInAbout field to project schema and update project visibility (e8412eca)

### 2.10.0 (2025-06-22)

##### New Features

* **Blog:**  add proof-of-concept for framework-agnostic theme system (a68529f7)

##### Refactors

* **Blog:**  sort posts by publish date for featured and blog sections (8dd96a8e)

### 2.9.0 (2025-06-17)

##### New Features

* **Home:**  add Featured Projects section and update translations (0d6aee28)
* **Project:**  add imageProjectPrefix to enhance image handling (38746269)

#### 2.8.1 (2025-06-15)

##### Bug Fixes

* **Project:**  improve project image handling and layout consistency (65e23d35)

### 2.8.0 (2025-06-15)

##### New Features

* **ImageGallery:**  add image gallery component for ixiptla project (99a59d4b)

#### 2.7.1 (2025-06-15)

##### New Features

* **projects:**  enhance ixiptla project details with performance optimizations and accessibility features (e689070b)

##### Refactors

* **projects:**  update project titles, descriptions, and publish dates (e6250b14)

### 2.7.0 (2025-06-15)

##### New Features

* **projects:**  add projects page and update navigation (3a238539)

##### Refactors

* **Project:**  update project display styles and improve navigation (d12e7154)

### 2.6.0 (2025-06-07)

##### Documentation Changes

*  update README to include DeepWiki badge (1f0b454e)

### 2.5.0 (2025-06-07)

##### New Features

* **blog:**  add design tokens evolution article in English and Spanish (ee8b9600)

##### Bug Fixes

* **blog:**  update image paths for design tokens evolution article (6f2c1f61)

##### Refactors

* **i18n:**  update contact section descriptions for clarity (7362645d)

### 2.4.0 (2025-06-02)

##### Chores

* **Education:**  remove EducationCard component and its references (9ed5f49f)

##### New Features

* **Contact:**
  *  enhance contact form with translations and new section (8271a48f)
  *  implement contact form with 3D avatar interaction (52fa4c2a)

##### Bug Fixes

* **blog:**  update repository links for design tokens (89c87055)

##### Refactors

* **Navigation:**
  *  improve type safety and code consistency (113c3abf)
  *  enhance section navigation logic and smooth scrolling (c5d83365)
* **i18n:**  replace hardcoded language types with Lang type (ffdfc163)

### 2.3.0 (2025-06-01)

##### Chores

* **vscode:**  update cSpell dictionary with additional words (82ed03e3)
* **Design Tokens:**  update design tokens and add yarn configuration (c8edd072)

##### New Features

* **ConnectSection:**  add client-side translations for email copy notifications (b94a9b9b)

##### Bug Fixes

* **Navigation:**  correct logo link format for home navigation (411d86c5)

### 2.2.0 (2025-05-31)

##### Refactors

* **Projects:**
  *  update link formatting for project entries (57f8495f)
  *  enhance project card structure and add icon (dfa8d5cc)
* **blog:**  improve blog index layout and formatting (a348583b)

### 2.1.0 (2025-05-31)

##### New Features

* **sitemap:**  integrate sitemap generation and update configuration (46ccec68)

## 2.0.0 (2025-05-31)

##### Chores

* **content:**  remove outdated image assets and update project references (90d6fcac)
* **blog:**  remove outdated image assets and update references (3fa0f200)
* **npm:**  add .npmrc for GitHub npm registry configuration (0b34238e)
* **vscode:**  add custom words to cSpell configuration (bc40a9aa)
* **yarnrc:**  add yarn configuration for GitHub npm registry (2f4e2709)
* **yarn.lock:**  update dependencies to latest versions (4701506c)

##### New Features

* **about:**  update resume link and enhance email copy functionality (4e79a14a)
* **content:**
  *  integrate MDX support and update content loaders (8a46084f)
  *  add schemas for blog and project posts frontmatter (bac6ca57)
* **blog:**  add design tokens library documentation in English and Spanish (6055dbc7)

##### Bug Fixes

* **home:**  correct image source path for featured posts (acf043f4)

##### Refactors

* **global.css:**
  *  integrate design tokens and update color variables (1e651b98)
  *  update theme transition styles for improved accessibility (315dd8a3)
* **ThemeSwitcher:**  update theme handling and improve system theme detection (eedb1d43)
* **About:**  standardize typography and layout across components (19bbf226)
* **ExperienceCard:**  update text size and enhance experience descriptions (dcb2fcff)

#### 1.0.2 (2025-05-26)

##### New Features

* **ThemeSwitcher:**  add theme switcher visibility based on system dark mode (545f5329)

##### Refactors

* **Navigation:**  streamline language handling across navigation components (c6451ce8)

#### 1.0.1 (2025-05-25)

##### Bug Fixes

* **Avatar:**  ensure greeting animation plays correctly with group reference (9f0de38d)

##### Refactors

* **About:**  standardize text sizes across education, experience, profile, and summary cards (9a0f77bd)

## 1.0.0 (2025-05-25)

##### Chores

*  prepare minor release for STRUCTURE (c0c97164)
*  prepare minor release for COLLECTIONS (bbd42990)
* **rules:**  remove outdated git conventional commit messages documentation (3b538ddb)
* **Project:**
  *  add project purpose documentation for Código Obsidiana (e4576017)
  *  integrate Tailwind CSS and update project structure guidelines (707b3ce8)
* **Dependencies:**  add husky for pre-commit hooks and mark package as private (d45c5777)
* **Release:**  add release preparation scripts and update package.json (0b27528b)

##### New Features

* **Blog:**
  *  add back navigation links to blog and project pages (8adad5a4)
  *  enhance blog layout with subtitle and dynamic content (7deb4509)
  *  add new blog post on frontend architecture and update featured posts section (915dde3e)
* **README:**
  *  update project structure and technology versions (9c0a86bc)
  *  update project description and structure for Código Obsidiana (fbc3e892)
* **Avatar:**  integrate 3D avatar model and canvas component (8e1d91e4)
* **Home:**  add new sections for hero, featured posts, about preview, and connect (53761f39)
* **Projects:**
  *  add Batch QR Generator project with bilingual support (19d7f0bd)
  *  add new bilingual project entries and enhance project display (c756af4f)
  *  add bilingual project showcase and update content configuration (68f08733)
* **Layout:**  replace Layout component with MainLayout for improved structure (e974c7b0)
* **Assets:**
  *  add Open Graph image for improved social sharing (1ccf43a3)
  *  update favicon SVG and link in layout for improved branding (49bbcfd6)
  *  integrate astro-icon for logo and replace deprecated SVG, add new logo asset (152cd0f1)
* **Navigation:**
  *  refactor navigation structure and add blog links (63a82e1e)
  *  implement responsive navigation component with language support and loading spinner (05290a3f)
* **About:**
  *  update ProfileCard and localization for enhanced personal branding and SEO (13af0800)
  *  add SectionNav component for improved navigation and integrate with ProfileCard (5f0b3609)
  *  enhance about section with new SummaryCard component and update existing cards for improved layout and styling (8df8046f)
  *  implement language switcher component and integrate with navigation (c8b60799)
  *  add Profile, Experience, Skills, and Education cards for about page (fcaa096b)
* **Content:**  implement blog collections and add demo posts in English and Spanish (965c364f)
* **Theme:**  add ThemeSwitcher component and integrate with navigation for theme toggling (10b43f6c)
* **SEO:**  add color-scheme meta tag for dark mode support (a8b3aa39)
* **i18n:**
  *  enhance language files with meta descriptions and footer rights (0aa1c700)
  *  implement multilingual support with language detection and translations (9ad191ab)

##### Bug Fixes

* **Projects:**  update image paths for project previews (de8a944c)
* **Navigation:**  update logo color to use primary light variable (4460b1b3)

##### Refactors

* **Home:**  simplify language handling in sections (062f5361)
* **Styles:**  remove inline styles for improved maintainability (c7aadeb4)
* **About:**
  *  streamline section navigation and enhance localization (bcfa911e)
  *  remove SkillsCard component and update localization (879990c4)
  *  update icon dependencies and improve ProfileCard layout (8fc0082d)
  *  introduce SectionTitle component for consistent headings (8c56a8d0)
  *  standardize heading sizes across About section components (b1125ac9)
  *  standardize heading styles and improve layout consistency (a650bfe0)
* **Navigation:**
  *  improve navigation styles and layout consistency (785c301b)
  *  update color variables for improved theme consistency (4042c149)
  *  simplify styles and adjust layout padding for consistency (3ea7a708)
  *  update ThemeSwitcher import path and adjust layout padding (05d9e141)
* **ThemeSwitcher:**  optimize theme handling logic and improve type safety (b203f690)
* **Rules:**  update content guidelines and structure for Astro components and branding (1839f9d6)

### 0.2.0 (2025-05-25)

##### Chores

*  prepare minor release for COLLECTIONS (bbd42990)
* **rules:**  remove outdated git conventional commit messages documentation (3b538ddb)
* **Project:**
  *  add project purpose documentation for Código Obsidiana (e4576017)
  *  integrate Tailwind CSS and update project structure guidelines (707b3ce8)
* **Dependencies:**  add husky for pre-commit hooks and mark package as private (d45c5777)
* **Release:**  add release preparation scripts and update package.json (0b27528b)

##### New Features

* **Home:**  add new sections for hero, featured posts, about preview, and connect (53761f39)
* **Projects:**
  *  add Batch QR Generator project with bilingual support (19d7f0bd)
  *  add new bilingual project entries and enhance project display (c756af4f)
  *  add bilingual project showcase and update content configuration (68f08733)
* **Layout:**  replace Layout component with MainLayout for improved structure (e974c7b0)
* **README:**  update project description and structure for Código Obsidiana (fbc3e892)
* **Assets:**
  *  add Open Graph image for improved social sharing (1ccf43a3)
  *  update favicon SVG and link in layout for improved branding (49bbcfd6)
  *  integrate astro-icon for logo and replace deprecated SVG, add new logo asset (152cd0f1)
* **Navigation:**
  *  refactor navigation structure and add blog links (63a82e1e)
  *  implement responsive navigation component with language support and loading spinner (05290a3f)
* **About:**
  *  update ProfileCard and localization for enhanced personal branding and SEO (13af0800)
  *  add SectionNav component for improved navigation and integrate with ProfileCard (5f0b3609)
  *  enhance about section with new SummaryCard component and update existing cards for improved layout and styling (8df8046f)
  *  implement language switcher component and integrate with navigation (c8b60799)
  *  add Profile, Experience, Skills, and Education cards for about page (fcaa096b)
* **Content:**  implement blog collections and add demo posts in English and Spanish (965c364f)
* **Theme:**  add ThemeSwitcher component and integrate with navigation for theme toggling (10b43f6c)
* **SEO:**  add color-scheme meta tag for dark mode support (a8b3aa39)
* **i18n:**
  *  enhance language files with meta descriptions and footer rights (0aa1c700)
  *  implement multilingual support with language detection and translations (9ad191ab)

##### Bug Fixes

* **Navigation:**  update logo color to use primary light variable (4460b1b3)

##### Refactors

* **Styles:**  remove inline styles for improved maintainability (c7aadeb4)
* **About:**
  *  streamline section navigation and enhance localization (bcfa911e)
  *  remove SkillsCard component and update localization (879990c4)
  *  update icon dependencies and improve ProfileCard layout (8fc0082d)
  *  introduce SectionTitle component for consistent headings (8c56a8d0)
  *  standardize heading sizes across About section components (b1125ac9)
  *  standardize heading styles and improve layout consistency (a650bfe0)
* **Navigation:**
  *  improve navigation styles and layout consistency (785c301b)
  *  update color variables for improved theme consistency (4042c149)
  *  simplify styles and adjust layout padding for consistency (3ea7a708)
  *  update ThemeSwitcher import path and adjust layout padding (05d9e141)
* **ThemeSwitcher:**  optimize theme handling logic and improve type safety (b203f690)
* **Rules:**  update content guidelines and structure for Astro components and branding (1839f9d6)

### 0.1.0 (2025-05-24)

##### Chores

* **rules:**  remove outdated git conventional commit messages documentation (3b538ddb)
* **Project:**
  *  add project purpose documentation for Código Obsidiana (e4576017)
  *  integrate Tailwind CSS and update project structure guidelines (707b3ce8)
* **Dependencies:**  add husky for pre-commit hooks and mark package as private (d45c5777)
* **Release:**  add release preparation scripts and update package.json (0b27528b)

##### New Features

* **Assets:**
  *  add Open Graph image for improved social sharing (1ccf43a3)
  *  update favicon SVG and link in layout for improved branding (49bbcfd6)
  *  integrate astro-icon for logo and replace deprecated SVG, add new logo asset (152cd0f1)
* **Navigation:**
  *  refactor navigation structure and add blog links (63a82e1e)
  *  implement responsive navigation component with language support and loading spinner (05290a3f)
* **About:**
  *  update ProfileCard and localization for enhanced personal branding and SEO (13af0800)
  *  add SectionNav component for improved navigation and integrate with ProfileCard (5f0b3609)
  *  enhance about section with new SummaryCard component and update existing cards for improved layout and styling (8df8046f)
  *  implement language switcher component and integrate with navigation (c8b60799)
  *  add Profile, Experience, Skills, and Education cards for about page (fcaa096b)
* **Content:**  implement blog collections and add demo posts in English and Spanish (965c364f)
* **Theme:**  add ThemeSwitcher component and integrate with navigation for theme toggling (10b43f6c)
* **SEO:**  add color-scheme meta tag for dark mode support (a8b3aa39)
* **i18n:**
  *  enhance language files with meta descriptions and footer rights (0aa1c700)
  *  implement multilingual support with language detection and translations (9ad191ab)

##### Bug Fixes

* **Navigation:**  update logo color to use primary light variable (4460b1b3)

##### Refactors

* **ThemeSwitcher:**  optimize theme handling logic and improve type safety (b203f690)
* **Rules:**  update content guidelines and structure for Astro components and branding (1839f9d6)
* **Navigation:**
  *  update color variables for improved theme consistency (4042c149)
  *  simplify styles and adjust layout padding for consistency (3ea7a708)
  *  update ThemeSwitcher import path and adjust layout padding (05d9e141)

