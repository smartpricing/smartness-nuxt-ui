# Smartness UI 🤝🏼 Nuxt UI

[![Nuxt](https://img.shields.io/badge/Nuxt-4.x-a5a5ff.svg)](https://nuxt.com)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.x-a5a5ff.svg)](https://tailwindcss.com)

A customizable Nuxt Layer built on top of Nuxt UI v4, featuring the Smartness design system with custom color palette, typography, and component variants.

## ✨ Features

- **Custom Design System** - Pre-configured with Smartness brand colors and typography
- **Nuxt Layer Architecture** - Easy to integrate into any Nuxt 4 project
- **Compatible** - Fully compatile with the original Smartness UI design system
- **Custom Component Variants** - Component styles with gradient effects
- **TypeScript Ready** - Full TypeScript support out of the box
- **Rich Color Palette** - Primary, secondary, support colors plus specialized variants
- **Responsive Design** - Mobile-first approach with TailwindCSS v4
- **Performance Optimized** - Built for the modern web with Nuxt 4 and Vite
- **Interactive Playground** - Development environment with live preview
- **Highly Customizable** - Override any component style or behavior
- **Modern Dependencies** - Based on Reka UI, VueUse, and latest ecosystem tools

## 🚀 Quick Start

### Installation (standalone)

If your project does **not** use `@dev.smartpricing/smartness-ui`, add the layer as a dependency in your `package.json`:

```json
{
	"dependencies": {
		"nuxt-ui-layer": "github:smartpricing/smartness-nuxt-ui#vX.Y.Z"
	}
}
```

Then extend the layer in your `nuxt.config.ts`:

```ts
export default defineNuxtConfig({
	extends: [
		["nuxt-ui-layer"]
	],
	css: ["@/assets/css/custom.css"]
});
```

The layer already ships the single Tailwind entry point (`@import "tailwindcss"` + `@import "@nuxt/ui"` + the Smartness theme), so your app must **not** import Tailwind again. A second `@import "tailwindcss"` would emit a duplicate preflight/theme with Tailwind defaults that overrides the layer theme (e.g. `--font-sans` falls back to the system font instead of Saans).

If your `assets/css/custom.css` only contains plain CSS, no setup is needed. If it uses Tailwind directives (`@apply`, `--spacing()`, theme functions), reference the layer stylesheet instead of importing Tailwind:

```css
@reference "nuxt-ui-layer/app/assets/css/main.css";

.my-class {
	@apply transition-opacity duration-300;
}
```

`@reference` makes the layer theme and utilities available to `@apply` without emitting any duplicate CSS. There is no need to redeclare `--font-sans` — Saans is applied globally by the layer.

### Installation with Smartness UI

This layer has full compatibility with the Smartness UI design system.

If your project already uses `@dev.smartpricing/smartness-ui`, do **not** add the layer to `package.json`. Instead, extend it directly in your `nuxt.config.ts` with `install: true`:

```ts
export default defineNuxtConfig({
	extends: [
		["github:smartpricing/smartness-nuxt-ui#vX.Y.Z", { install: true }]
	],
	css: ["@/assets/css/custom.css"]
});
```

In your `custom.css`, import the Smartness UI stylesheets:

```css
@import "@dev.smartpricing/smartness-ui/dist/tailwind";
@import "@dev.smartpricing/smartness-ui/dist/smartness-ui";
```

> **Warning**: do not add `@import "tailwindcss"` here — the layer already provides the Tailwind entry point, and a second import would override the layer theme (fonts, radius, colors) with Tailwind defaults. For `@apply` support in this file, add `@reference "nuxt-ui-layer/app/assets/css/main.css";` at the top.

Need something more? Head to the [Nuxt Layer configuration](https://nuxt.com/docs/4.x/guide/going-further/layers) guide or [Nuxt UI documentation](https://ui4.nuxt.com/docs/getting-started/installation/nuxt)

## 🎨 Design System

### Color Palette

The layer comes with a comprehensive color system:

```ts
{
  primary: 'petrol-blue'     // Main brand color
  secondary: 'sky',           // Secondary actions
  support: 'warm-gray',       // Secondary brand elements
  burgundy: 'burgundy',       // Accent color
  lemon: 'lemon',            // Highlight color
  info: 'info',              // Information states
  success: 'success',        // Success states
  warning: 'warning',        // Warning states
  error: 'error',            // Error states
  offblack: 'off-black',     // Custom dark color
  learning: 'learning',      // Highlight context
  ai: 'ai'                   // AI features
}
```

### Typography

Built with the custom **Saans** font family:

```css
--font-sans: "Saans", "sans-serif";
```

Includes both regular and italic variants with variable font weights (100-900) with the help of `@nuxt/fonts``

[Prose and typography](https://ui4.nuxt.com/docs/typography#with-prose-components) components from NuxtUI are made available for easier text styling and customization out-of-the-box.

### Usage of custom components

#### AI Button
```vue
<UButton color="ai">
  AI Feature
</UButton>
```

#### Learning Button
```vue
<UButton color="learning">
  Learning Content
</UButton>
```

## Caveats

### Without Smartness UI

When installed standalone, all layer dependencies (`zod`, `@vueuse/core`, etc.) can be imported directly from their packages:

```ts
import { z } from "zod";
import { useLocalStorage } from "@vueuse/core";
import type { AvatarProps } from "#ui/types";
```

### With Smartness UI

When used alongside `@dev.smartpricing/smartness-ui`, dependency resolution conflicts may arise. In this case, use the layer runtime alias to import dependencies:

```ts
// Zod
import { z } from "#layers/smartness-nuxt-ui";

// VueUse
import { useLocalStorage } from "#imports";

// NuxtUI
import type { AvatarProps } from "#ui/types";
```

This ensures type safety without installing the modules directly in your project.

## Development Setup

Clone and set up for development:

```bash
git clone https://github.com/smartpricing/smartness-nuxt-ui
cd smartness-nuxt-ui
pnpm install
pnpm dev
```

### Generated CSS

`app/assets/css/variables.css` is a generated file committed to the repo. Regenerate it on demand only when its source changes:

```bash
pnpm generate:colors   # after editing app/config/palette.ts
```

The Saans `@font-face` rules and their metric-adjusted fallback faces are generated at build time by `@nuxt/fonts` from `public/fonts/`.

Commit the regenerated CSS together with the source change.

## 🛠 Tech Stack

- **[Nuxt 4](https://nuxt.com)** - The Intuitive Vue Framework
- **[Nuxt UI v4](https://ui4.nuxt.dev)** - Fully styled and customizable components
- **[TailwindCSS v4](https://tailwindcss.com)** - Utility-first CSS framework
- **[Reka UI](https://reka-ui.com)** - Unstyled, accessible components for Vue
- **[VueUse](https://vueuse.org)** - Collection of essential Vue composition utilities
- **[TypeScript](https://typescriptlang.org)** - Type-safety
- **[ESLint](https://eslint.org)** - Code linting with customized Anthony Fu's config

## 📁 Project Structure

```
smartness-nuxt-ui/
├── .playground/         # Development playground
├── app/                 # Layer application
│   ├── assets/
│   │   ├── css/         # Stylesheets and variables
│   │   └── fonts/       # Custom font files
│   └── app.config.ts    # UI configuration
├── runtime/             # Custom exports folder
│   └── index.ts         # Custom exports
├── nuxt.config.ts       # Nuxt layer configuration
└── package.json
```

## ⚙️ Configuration

### App Config

To extend and customize the UI, update the layer `app.config.ts`:

```ts
export default defineAppConfig({
	ui: {
		colors: {
			primary: "petrol-blue",
			secondary: "sky"
			// ...
		},
		button: {
			// Create custom button variants
			compoundVariants: [
				{
					color: "ai",
					variant: "solid",
					class: "btn-ai"
				}
			]
		}
	}
});
```

And reflect color changes in the `nuxt.config.ts`:

```ts
export default defineNuxtConfig({
	ui: {
		prose: true, // Allow NuxtUI typography components to be used
		content: true, // Allow NuxtUI typography components to be used
		colorMode: false, // Disable auto dark mode in early stages of development
		theme: {
			colors: [
				"primary",
				"secondary",
				"support",
				"burgundy",
				"lemon",
				"info",
				"success",
				"warning",
				"error",
				"offblack",
				"learning",
				"ai"
			],
			defaultVariants: {
				color: "secondary"
			}
		}
	}
});
```

Every project that uses the new Smartness Nuxt UI can extend and/or override colors, variants, defaults, fonts, configurations, etc. if needed.

## Lockfile

If any layer dependencies get updated, the lockfile must be recreated: the playground image installs with `--frozen-lockfile` and fails with `ERR_PNPM_OUTDATED_LOCKFILE` otherwise.

## Release

Run `pnpm release` from an up-to-date `main` with a clean working tree. It bumps the version, updates `CHANGELOG.md`, commits and tags.

`main` is protected by organization rulesets that only accept changes through a pull request, so the direct push is rejected. The script then pushes the release commit to `release/vX.Y.Z`, opens a pull request and merges it with a merge commit. This step needs the [GitHub CLI](https://cli.github.com) (`gh`) installed and authenticated (`gh auth login`).

The tag is pushed last, once `main` holds the release commit, and it triggers `.github/workflows/release.yml` (GitHub release and Slack notification).

## Playground deploy

The playground runs on Kubernetes at https://ui.smartness.com, deployed on every push to `main`. See [docs/deployment.md](docs/deployment.md).

### Nuxt Config

The layer automatically configures:

- Nuxt UI with prose (typography) components support
- ESLint with modern configuration
- Font optimization with Nuxt Fonts

## 🎪 Playground

The included playground provides a development environment:

```bash
# Start development server
pnpm dev

# Build playground
pnpm build

# Generate static site
pnpm generate

# Preview built site
pnpm preview
```

## 🔧 Customization

### Override Styles

Override the layer's CSS variables from your app stylesheet (loaded after the layer's, so it wins the cascade). Use `:root`, not `@theme` — `@theme` requires a Tailwind entry point, which only the layer owns:

```css
:root {
	--color-primary: #your-color;
	--ui-radius: 0.5rem;
}
```

### Extend Components

Add your own component variants:

```ts
// app.config.ts
export default defineAppConfig({
	ui: {
		button: {
			compoundVariants: [
				{
					color: "custom",
					variant: "solid",
					class: "bg-custom-500 text-white"
				}
			]
		}
	}
});
```

## 📦 Dependencies

### Core Dependencies
- `@nuxt/ui` - UI components and styling
- `reka-ui` - Headless UI primitives
- `@vueuse/core` & `@vueuse/nuxt` - Composition utilities
- `@nuxt/fonts` - Font optimization
- `tailwindcss` & `@tailwindcss/vite` - Styling framework
- `zod` - Schema validation

### Development
- `@antfu/eslint-config` - ESLint configuration
- `@nuxt/eslint` - Nuxt ESLint integration
- `nuxt` - Framework
- `typescript` - Type checking

## 🚦 Requirements

- **Node.js** >= 23
- **Package Manager**: pnpm (recommended)

---

## 📚 Documentation

- **Components, composables, theming, locale and UI guidelines:** the `smartness-ui` skill in the team claude-collection repo (`skills/smartness-ui/`)
- **Nuxt UI components:** [Nuxt UI v4 Documentation](https://ui4.nuxt.dev)

Built with ❤️ by the Smartness team
