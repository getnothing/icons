<div align="center">
  <img src=".github/logo.svg" width="96" alt="nothing icons" />
  <h1>nothing icons</h1>
  <p><strong>1,512 icons in six styles, as React components that render on the server.</strong></p>
  <p>Thin, light, regular, bold, fill and duotone: 9,072 drawings, tree-shakable, one provider for the whole app.</p>
  <p><a href="https://getnothing.github.io/icons/">Website</a> · <a href="https://getnothing.github.io/icons/getting-started/">Docs</a> · <a href="https://getnothing.github.io/icons/catalog/">Catalog</a> · <a href="https://github.com/getnothing/icons/releases">Changelog</a></p>

[![Release](https://img.shields.io/github/v/release/getnothing/icons?color=0e5a85)](https://github.com/getnothing/icons/releases)
[![License: MIT](https://img.shields.io/badge/license-MIT-44474a)](LICENSE)
[![CI](https://github.com/getnothing/icons/actions/workflows/ci.yml/badge.svg)](https://github.com/getnothing/icons/actions/workflows/ci.yml)
[![Built by AI](https://img.shields.io/badge/built%20by-AI%20agents-8ccfe8)](#-built-by-ai)

</div>

<p align="center"><img src=".github/assets/hero.webp" width="860" alt="Twenty-four icons, each drawn in the six styles thin, light, regular, bold, fill and duotone" /></p>

> [!NOTE]
> Early development: 0.x. Until the npm release, install the tarball attached to the
> [latest GitHub Release](https://github.com/getnothing/icons/releases/latest). Part of
> [getnothing](https://github.com/getnothing); the components of [nothing ui](https://github.com/getnothing/ui) use them.

## 📖 Table of Contents

- [✨ What it is](#-what-it-is)
- [⚙️ How it works](#%EF%B8%8F-how-it-works)
- [💾 Install](#-install)
- [🚀 Usage](#-usage)
- [🔣 API](#-api)
- [🔀 Dynamic icons](#-dynamic-icons)
- [♿ Accessibility and server rendering](#-accessibility-and-server-rendering)
- [🏷️ Metadata and naming](#%EF%B8%8F-metadata-and-naming)
- [🛠️ Build from source](#%EF%B8%8F-build-from-source)
- [📂 Project layout](#-project-layout)
- [🤖 Built by AI](#-built-by-ai)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [⭐ Star History](#-star-history)

## ✨ What it is

**1,512 icons, each in six styles** (thin, light, regular, bold, fill, duotone: 9,072 drawings) as React 19
components. Static named imports are tree-shakable, one provider sets the style for a whole app, and every icon
renders on the server. No runtime dependency; React 19 is the only peer.

All published artwork comes from [Phosphor](https://phosphoricons.com) 2.1.1 (MIT). An icon is published only once it
exists in every style; two incomplete supplemental candidates wait in `staging/`.

## ⚙️ How it works

A generator reads the pinned `@phosphor-icons/core` SVGs offline, validates every one of them, and writes one module
per icon (its six variants, nothing else) plus `metadata.json` and a dynamic loader index. TypeScript emits unbundled
ESM, so a bundler keeps only the icons you import. A shared renderer draws the SVG; `IconProvider` passes defaults
down through React context.

## 💾 Install

```sh
pnpm add @getnothing/icons
```

## 🚀 Usage

```tsx
import { GearIcon, CopyIcon, IconProvider } from '@getnothing/icons';

export function Toolbar() {
  return (
    <IconProvider variant="regular" size={24}>
      <button aria-label="Settings">
        <GearIcon />
      </button>
      <CopyIcon title="Copy" variant="duotone" />
    </IconProvider>
  );
}
```

Static named imports are tree-shakable. A direct module import is also available:

```tsx
import { GearIcon } from '@getnothing/icons/icons/gear';
```

Every icon module contains only its own six variants. There is no global path registry in the static entry.

## 🔣 API

Every per-icon component accepts native SVG props, including `ref`, events, `style`, `className`, `width` and
`height`, plus these props:

| Prop          | Type                                                  | Default / behavior                                                                                 |
| ------------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `variant`     | `thin \| light \| regular \| bold \| fill \| duotone` | Nearest provider, then `regular`                                                                   |
| `size`        | `number \| string`                                    | Nearest provider, then `1em`; sets width and height                                                |
| `color`       | `string`                                              | `currentColor`; sets SVG color, all paths inherit it                                               |
| `title`       | `string`                                              | Non-empty title produces `<title>` and `role="img"`; absent/blank title means `aria-hidden="true"` |
| `strokeWidth` | Native SVG type                                       | Nearest provider; only affects explicitly stroked content                                          |
| `ref`         | `Ref<SVGSVGElement>`                                  | Goes directly to the outer SVG; React 19 plain prop                                                |

Explicit `width` / `height` override `size`. The fixed `viewBox`, `fill`, accessibility role and hidden state preserve
icon invariants. The base class is `nt-icon`; custom classes are appended. `data-variant` exposes the resolved style.
A caller-supplied `id` is forwarded, but the library never creates IDs, masks, or clip paths.

`IconProvider` accepts `variant`, `size`, `strokeWidth` and `children`. Nested providers inherit omitted defaults.
Per-icon values override the provider. `useIconContext()` returns the current defaults for custom icon components.

**Stroke width:** Phosphor uses filled outlines, not live SVG strokes. Changing `strokeWidth` does not change the
weight of these paths. Choose `variant` to change visual weight. Provider stroke width is available to custom
stroked SVG content; synthesizing extra outlines with a stroke would distort the original drawings.

Duotone opacity inherits this CSS custom property (no stylesheet import is necessary):

```css
.toolbar {
  --nt-icon-duotone-opacity: 0.35;
}
```

The secondary paths use `currentColor` with `opacity: var(--nt-icon-duotone-opacity, 0.2)`. The default is 0.2.

## 🔀 Dynamic icons

```tsx
import { Icon } from '@getnothing/icons/dynamic';
import type { IconName } from '@getnothing/icons/dynamic';

const name: IconName = 'gear';
<Icon name={name} title="Settings" variant="fill" fallback={<span aria-hidden="true" />} />;
```

`dynamic.js` has literal `import()` loaders and loads only the requested icon module at runtime. Bundlers can split
those imports into separate chunks. It does carry the complete name-to-loader index; use static imports when the
name is known at build time. The static entry never imports the dynamic entry or metadata.

`fallback` defaults to `null` and is rendered through Suspense while loading. Unknown runtime names throw
`Unknown icon: <name>`; validate external names against metadata and use an error boundary for loading failures.

## ♿ Accessibility and server rendering

Put the accessible name on the button when the icon decorates an action. Use `title` for standalone meaningful
images. A non-empty title is required to expose an icon even if other ARIA props are supplied. Native ARIA attributes
are forwarded; explicit `aria-label` or `aria-labelledby` can refine the name of a titled icon.

Each generated icon calls `useIconContext`, so it carries `'use client'`, as does the provider and dynamic component.
The shared SVG renderer and types do not use hooks and stay directive-free. TypeScript preserves these boundaries.
This deliberately favors provider-driven style changes over a separate provider-free RSC-only API. Server Components
may import these client components. Ordinary React server rendering works without browser globals and is tested for
every icon and every style. No Next.js integration test is included yet.

Static icons work with `renderToString` and `renderToStaticMarkup`. Dynamic icons suspend: use React streaming SSR
for their resolved artwork; non-streaming renderers emit the fallback. The icons do not animate and inherit the
surrounding text color, including system colors in forced-colors mode.

## 🏷️ Metadata and naming

`@getnothing/icons/metadata.json` exports an array with `name`, `componentName`, `category`, `tags`, `source`,
`license`, and `variants`. Names are the descriptive upstream kebab-case glyph names; component names use the
upstream PascalCase plus `Icon`. Names and component names are checked for uniqueness. Source category `brands`
and logo glyphs normalize to `brand`; other categories normalize to kebab-case. Search tags retain upstream terms
and add name tokens, removing upstream release markers. No misleading aliases are introduced: `CopyIcon` draws
Phosphor's copy glyph, and `GearIcon` draws its gear.

## 🛠️ Build from source

Develop inside [getnothing/monorepo](https://github.com/getnothing/monorepo) (Node 26, pnpm 12), where this
repository is the `packages/icons` submodule:

```sh
pnpm --filter @getnothing/icons build
pnpm --filter @getnothing/icons test
pnpm --filter @getnothing/icons check-types
pnpm --filter @getnothing/icons lint
```

The generator reads the pinned `@phosphor-icons/core@2.1.1` devDependency offline after install. It validates every
source SVG, generates `.generated/`, and emits unbundled ESM and declarations into `dist/` with TypeScript.
Build output includes metadata and third-party notices. Generated source and build output are gitignored; do not
commit them. Tests and type checks rebuild first so they also work after a clean checkout.

The suite covers all 9,072 rendered variants, unique names, complete metadata, SSR, title/decorative semantics,
refs, provider inheritance/updates, dynamic name changes and errors, deterministic regeneration, rejection of
unsupported SVG markup, staging exclusion, and a real Rolldown consumer bundle proving that one named import
retains only that icon's geometry. Rolldown is a devDependency used only for this check.

## 📂 Project layout

```text
icons/
├── scripts/      generate.ts (Phosphor → modules), build.ts, svg.ts (SVG validation)
├── src/          provider, renderer and types; generated icons go to .generated/ (gitignored)
├── staging/      supplemental candidates, never published until complete
└── tests/        contracts, pipeline and SVG tests
```

## 🤖 Built by AI

nothing icons is built by a [Codex](https://openai.com/codex) agent, sole writer of this repository's sources and
generator, directed and reviewed by the getnothing maintainer. Every change goes through tests and CI.

## 🤝 Contributing

Issues and pull requests are welcome; commits follow [gitmoji](https://gitmoji.dev). Adding or upgrading icons:

1. For a Phosphor update, pin the exact new version in `package.json` and update source provenance in the generator,
   catalog count assertion, notices, README and handoff. Inspect the upstream catalog and license changes.
2. The importer accepts the pinned release's simple path-only SVG structure. Unsupported elements, attributes,
   unexpected grids or missing variants fail the build. Extend its parser only with explicit validation and tests;
   never silently discard markup.
3. Keep the 24×24 viewBox. Phosphor paths remain mathematically identical under the exact `24 / 256 = 0.09375`
   group transform. This preserves optical size, corner design and weight without lossy coordinate rounding.
4. For a supplemental glyph, place the source SVG and versioned provenance in `staging/manifest.json`, and preserve
   its license in both notices files. Staging is never scanned by the publication generator.
5. Before promotion, draw and review **all six styles** at small and large sizes alongside Phosphor. Match grid,
   stroke logic, corner treatment and optical mass. Fill and duotone need intentional silhouettes and secondary
   layers; blindly increasing stroke width is not enough. Keep brand marks in `brand`.
6. Add a dedicated source adapter and committed curated geometry for approved additions, with the same completeness,
   metadata, normalization and render checks. Only then include them in generated exports and update counts.

## 📄 License

[MIT](LICENSE). Published glyphs and catalog metadata: Phosphor (MIT). Staging references: Lucide (ISC, with its upstream Feather
attribution) and Tabler (MIT). Complete upstream license and copyright texts are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md), copied
into the package and build output. Staging SVGs are not included in `dist` or package files.

## ⭐ Star History

[![Star History Chart](https://api.star-history.com/svg?repos=getnothing/icons&type=Date)](https://star-history.com/#getnothing/icons&Date)
