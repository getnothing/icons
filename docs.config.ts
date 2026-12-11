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
  home: false,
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
