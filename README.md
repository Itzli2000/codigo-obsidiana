# Código Obsidiana

[![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/Itzli2000/codigo-obsidiana)

A bilingual personal website and technical blog built with Astro, Tailwind CSS, and DaisyUI.

![Código Obsidiana](public/assets/logo.svg)

## 📝 Project Description

**Código Obsidiana** is a personal website that serves as:

- A technical blog sharing in-depth frontend development content, tutorials, and project insights
- A lightweight but elegant personal portfolio
- A fully bilingual (English & Spanish) platform for knowledge sharing

The site focuses on content related to React, 3D development, education, architecture, and frontend tooling.

## 🚀 Project Structure

Inside this project, you'll see the following directory structure:

```text
/
├── public/
│   └── assets/            # Static assets for the site
├── src/
│   ├── assets/            # Project assets processed during build
│   ├── components/        # Reusable UI components
│   │   ├── react/         # React-specific interactive components
│   │   ├── home/          # Homepage specific components
│   │   ├── about/         # About page components
│   │   ├── prose/         # Text content styling components
│   │   ├── Navigation/    # Site navigation components
│   │   ├── ThemeSwitcher/ # Theme toggle components
│   │   └── LanguageSwitcher/ # Language selection components
│   ├── constants/         # Shared constant values
│   ├── content/           # Content collections
│   │   ├── blog/          # Blog posts organized by language
│   │   │   ├── en/        # English blog content
│   │   │   └── es/        # Spanish blog content
│   │   └── projects/      # Project showcases and descriptions
│   ├── i18n/              # Internationalization configuration
│   ├── layouts/           # Page layouts and templates
│   ├── pages/             # Page components and routes
│   └── styles/            # Global styles and Tailwind configuration
└── package.json           # Project dependencies and scripts
```

## 🛠️ Technologies

- **[Astro](https://astro.build/) v5.8.0**: Core framework for building the site
- **[Tailwind CSS](https://tailwindcss.com/) v4**: Utility-first CSS framework
- **[DaisyUI](https://daisyui.com/) v5**: Component library for Tailwind CSS
- **[React](https://reactjs.org/) v19**: For interactive components
- **[Three.js](https://threejs.org/) v0.176.0**: For 3D visualizations
- **Content Collections**: For organizing and managing blog posts and other content
- **Multilingual Support**: Full English and Spanish language support

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                        | Action                                           |
| :----------------------------- | :----------------------------------------------- |
| `yarn install`                 | Installs dependencies                            |
| `yarn dev`                     | Starts local dev server at `localhost:4321`      |
| `yarn build`                   | Build your production site to `./dist/`          |
| `yarn preview`                 | Preview your build locally, before deploying     |
| `yarn astro ...`               | Run CLI commands like `astro add`, `astro check` |

## 🎨 Brand Identity

The visual identity of Código Obsidiana is characterized by:

- **Minimal, editorial aesthetic** in light (default) and dark themes that follow the system preference
- **Color palette** (from `@codigo-obsidiana/design-tokens`, defined in OKLCH):
  - Base backgrounds: cool gray-blues (`oklch(98% 0.014 261.3)` light, `oklch(22.3% 0.014 261.3)` dark)
  - Signature accent: Obsidian-orange (`oklch(70.3% 0.16 35)`), with a terracotta call to action (`#b0391b`) in the light theme
  - Action elements: cool blues (`oklch(72.6% 0.21 245)`, `oklch(78.3% 0.22 246)`)
- **Typography**:
  - Headlines: `Fraunces` - variable editorial serif
  - Body: `Inter` - clean, technical sans-serif
  - Code and labels: `JetBrains Mono`

## 👀 Want to Learn More?

- [Astro Documentation](https://docs.astro.build)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [DaisyUI Documentation](https://daisyui.com/docs)
