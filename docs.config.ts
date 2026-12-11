// icons cannot depend on @getnothing/docs or @getnothing/ui (ui depends on icons): type-only import, and the site's
// pages import ui through @getnothing/docs, which depends on it.
import type { DocsConfig } from '@getnothing/docs';

export default {
  project: 'icons',
  title: 'nothing icons',
  tagline: '1,512 icons in six styles, as React components that render on the server.',
  repo: 'getnothing/icons',
  version: { from: 'package.json' },
  contentDir: 'docs/site',
  // The demo's rules ride with the shell's stylesheet, so the prerendered wall is styled before any script runs.
  css: 'docs/site/_demo.css',
  home: {
    install: 'pnpm add @getnothing/icons',
    actions: [
      { label: 'Get started', href: '/getting-started/' },
      { label: 'Catalog', href: '/catalog/', variant: 'secondary' },
    ],
    demo: 'docs/site/_demo.tsx',
    features: [
      {
        title: 'Six styles',
        description:
          'Thin, light, regular, bold, fill and duotone: every icon is drawn in all six, and one variant prop switches between them. Pick one above and the whole wall redraws.',
        icon: 'swatches',
      },
      {
        title: 'Search by name or tag',
        description:
          'Each icon carries a category and tags in metadata.json. The bench searches its forty icons by them; the catalog searches all 1,512.',
        icon: 'magnifying-glass',
      },
      {
        title: 'Any size',
        description:
          'size sets width and height in px or any CSS length; it defaults to 1em, so an icon follows the text.',
        icon: 'resize',
      },
      {
        title: 'The wall',
        description:
          'Forty real components, rendered on the server: the SVG is in the page before JavaScript runs. They inherit the text colour.',
        icon: 'squares-four',
      },
      {
        title: 'JSX readout',
        description:
          'Point at an icon, or move through the wall with the arrow keys: the readout gives the JSX that draws it. Click to copy.',
        icon: 'brackets-angle',
      },
      {
        title: 'Accessible by default',
        description:
          'Without a title an icon is aria-hidden; with one it becomes role="img" with a <title>. Name the button, not the drawing.',
        icon: 'wheelchair',
      },
    ],
    specs: [
      { label: 'Icons', value: '1,512' },
      { label: 'Styles', value: '6' },
      { label: 'Drawings', value: '9,072' },
      { label: 'Categories', value: '18' },
      { label: 'Runtime dependencies', value: '0' },
      { label: 'React', value: '19' },
      { label: 'Artwork', value: 'Phosphor 2.1.1' },
      { label: 'Licence', value: 'MIT' },
    ],
  },
  nav: [
    { label: 'Docs', href: '/getting-started/' },
    { label: 'Catalog', href: '/catalog/' },
    { label: 'Releases', href: 'https://github.com/getnothing/icons/releases' },
  ],
  pages: () => [
    {
      route: '/catalog/',
      title: 'Icon catalog',
      description: 'Every icon in every style. Search by name or tag, pick a style, copy the name, the JSX or the SVG.',
      module: 'docs/site/_catalog.tsx',
      imports: { metadata: 'dist/metadata.json' },
      sidebar: { label: 'Catalog', order: 3 },
    },
  ],
} satisfies DocsConfig;
