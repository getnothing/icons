// icons cannot depend on @getnothing/docs or @getnothing/ui (ui depends on icons): type-only import, and the site's
// pages import ui through @getnothing/docs, which depends on it.
import type { DocsConfig } from '@getnothing/docs';

/** The English list with another language's words, item by item, in the same order. */
function translate<T extends object>(items: T[], words: Array<Partial<T>>): T[] {
  return items.map((item, index) => ({ ...item, ...words[index] }));
}

const actions = [
  { label: 'Get started', href: '/getting-started/' },
  { label: 'Catalog', href: '/catalog/', variant: 'secondary' as const },
];

const features = [
  {
    title: 'Six styles',
    description:
      'Thin, light, regular, bold, fill and duotone: every icon is drawn in all six, and one variant prop switches between them. Pick one above and the whole wall redraws.',
    icon: 'swatches' as const,
  },
  {
    title: 'Search by name or tag',
    description:
      'Each icon carries a category and tags in metadata.json. The bench searches its forty icons by them; the catalog searches all 1,512.',
    icon: 'magnifying-glass' as const,
  },
  {
    title: 'Any size',
    description: 'size sets width and height in px or any CSS length; it defaults to 1em, so an icon follows the text.',
    icon: 'resize' as const,
  },
  {
    title: 'The wall',
    description:
      'Forty real components, rendered on the server: the SVG is in the page before JavaScript runs. They inherit the text colour.',
    icon: 'squares-four' as const,
  },
  {
    title: 'JSX readout',
    description:
      'Point at an icon, or move through the wall with the arrow keys: the readout gives the JSX that draws it. Click to copy.',
    icon: 'brackets-angle' as const,
  },
  {
    title: 'Accessible by default',
    description:
      'Without a title an icon is aria-hidden; with one it becomes role="img" with a <title>. Name the button, not the drawing.',
    icon: 'wheelchair' as const,
  },
];

const specs = [
  { label: 'Icons', value: '1,512' },
  { label: 'Styles', value: '6' },
  { label: 'Drawings', value: '9,072' },
  { label: 'Categories', value: '18' },
  { label: 'Runtime dependencies', value: '0' },
  { label: 'React', value: '19' },
  { label: 'Artwork', value: 'Phosphor 2.1.1' },
  { label: 'Licence', value: 'MIT' },
];

const nav = [
  { label: 'Docs', href: '/getting-started/' },
  { label: 'Catalog', href: '/catalog/' },
  { label: 'Releases', href: 'https://github.com/getnothing/icons/releases' },
];

export default {
  project: 'icons',
  title: 'nothing icons',
  tagline: '1,512 icons in six styles, as React components that render on the server.',
  seo: {
    title: 'nothing icons — 1,512 React icons in six styles',
    description:
      '1,512 icons in thin, light, regular, bold, fill and duotone, as React components rendered on the server, with no runtime dependencies. Search the catalog.',
  },
  repo: 'getnothing/icons',
  version: { from: 'package.json' },
  contentDir: 'docs/site',
  // The demo's rules ride with the shell's stylesheet, so the prerendered wall is styled before any script runs.
  css: 'docs/site/_demo.css',
  home: {
    install: 'pnpm add @getnothing/icons',
    actions,
    demo: 'docs/site/_demo.tsx',
    features,
    specs,
  },
  nav,
  locales: ['en', 'fr', 'es'],
  translations: {
    fr: {
      tagline: '1 512 icônes en six styles, sous forme de composants React rendus côté serveur.',
      seo: {
        title: 'nothing icons — 1 512 icônes React en six styles',
        description:
          '1 512 icônes en six styles (thin, light, regular, bold, fill, duotone), en composants React rendus côté serveur, sans dépendance à l’exécution.',
      },
      nav: translate(nav, [{ label: 'Documentation' }, { label: 'Catalogue' }, { label: 'Versions' }]),
      home: {
        actions: translate(actions, [{ label: 'Bien démarrer' }, { label: 'Catalogue' }]),
        features: translate(features, [
          {
            title: 'Six styles',
            description:
              'Thin, light, regular, bold, fill et duotone : chaque icône est dessinée dans les six, et une seule prop variant passe de l’un à l’autre. Choisissez-en un ci-dessus et tout le mur se redessine.',
          },
          {
            title: 'Recherche par nom ou par tag',
            description:
              'Chaque icône a une catégorie et des tags dans metadata.json. Le banc cherche parmi ses quarante icônes avec eux ; le catalogue cherche parmi les 1 512.',
          },
          {
            title: 'Toutes les tailles',
            description:
              'size fixe la largeur et la hauteur en px ou dans toute unité CSS ; par défaut 1em, si bien qu’une icône suit le texte.',
          },
          {
            title: 'Le mur',
            description:
              'Quarante vrais composants, rendus côté serveur : le SVG est dans la page avant que JavaScript ne s’exécute. Ils héritent de la couleur du texte.',
          },
          {
            title: 'Lecture du JSX',
            description:
              'Pointez une icône, ou parcourez le mur avec les flèches : l’affichage donne le JSX qui la dessine. Cliquez pour le copier.',
          },
          {
            title: 'Accessible par défaut',
            description:
              'Sans title, une icône est aria-hidden ; avec un title, elle devient role="img" avec un <title>. Nommez le bouton, pas le dessin.',
          },
        ]),
        specs: translate(specs, [
          { label: 'Icônes', value: '1 512' },
          { label: 'Styles' },
          { label: 'Dessins', value: '9 072' },
          { label: 'Catégories' },
          { label: 'Dépendances à l’exécution' },
          { label: 'React' },
          { label: 'Dessins d’origine' },
          { label: 'Licence' },
        ]),
      },
    },
    es: {
      tagline: '1512 iconos en seis estilos, como componentes de React que se renderizan en el servidor.',
      seo: {
        title: 'nothing icons — 1512 iconos de React en seis estilos',
        description:
          '1512 iconos en seis estilos (thin, light, regular, bold, fill, duotone), como componentes de React renderizados en el servidor y sin dependencias en ejecución.',
      },
      nav: translate(nav, [{ label: 'Documentación' }, { label: 'Catálogo' }, { label: 'Versiones' }]),
      home: {
        actions: translate(actions, [{ label: 'Empezar' }, { label: 'Catálogo' }]),
        features: translate(features, [
          {
            title: 'Seis estilos',
            description:
              'Thin, light, regular, bold, fill y duotone: cada icono está dibujado en los seis, y una sola prop variant cambia de uno a otro. Elige uno arriba y todo el muro se vuelve a dibujar.',
          },
          {
            title: 'Búsqueda por nombre o etiqueta',
            description:
              'Cada icono tiene una categoría y etiquetas en metadata.json. El banco busca entre sus cuarenta iconos con ellas; el catálogo, entre los 1512.',
          },
          {
            title: 'Cualquier tamaño',
            description:
              'size fija el ancho y el alto en px o en cualquier unidad CSS; por defecto es 1em, así que el icono sigue al texto.',
          },
          {
            title: 'El muro',
            description:
              'Cuarenta componentes reales, renderizados en el servidor: el SVG está en la página antes de que se ejecute JavaScript. Heredan el color del texto.',
          },
          {
            title: 'Lectura del JSX',
            description:
              'Señala un icono o recorre el muro con las flechas: la lectura muestra el JSX que lo dibuja. Haz clic para copiarlo.',
          },
          {
            title: 'Accesible por defecto',
            description:
              'Sin title, un icono es aria-hidden; con title pasa a ser role="img" con un <title>. Ponle nombre al botón, no al dibujo.',
          },
        ]),
        specs: translate(specs, [
          { label: 'Iconos', value: '1512' },
          { label: 'Estilos' },
          { label: 'Dibujos', value: '9072' },
          { label: 'Categorías' },
          { label: 'Dependencias en tiempo de ejecución' },
          { label: 'React' },
          { label: 'Dibujos originales' },
          { label: 'Licencia' },
        ]),
      },
    },
  },
  // The catalog in each language: its words come from the page itself (useI18n), its title and description from here.
  pages: () =>
    (
      [
        {
          title: 'Icon catalog',
          description:
            'Every icon in every style. Search by name or tag, pick a style, copy the name, the JSX or the SVG.',
          label: 'Catalog',
        },
        {
          locale: 'fr',
          title: 'Catalogue d’icônes',
          description:
            'Chaque icône dans chaque style. Cherchez par nom ou par tag, choisissez un style, copiez le nom, le JSX ou le SVG.',
          label: 'Catalogue',
        },
        {
          locale: 'es',
          title: 'Catálogo de iconos',
          description:
            'Cada icono en cada estilo. Busca por nombre o etiqueta, elige un estilo y copia el nombre, el JSX o el SVG.',
          label: 'Catálogo',
        },
      ] as const
    ).map(({ title, description, label, ...rest }) => ({
      ...rest,
      route: '/catalog/',
      title,
      description,
      module: 'docs/site/_catalog.tsx',
      imports: { metadata: 'dist/metadata.json' },
      sidebar: { label, order: 3 },
    })),
} satisfies DocsConfig;
