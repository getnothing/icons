'use client';

import { useI18n } from '@getnothing/docs';
import { Icon, type IconName } from '@getnothing/icons/dynamic';
import {
  Button,
  Field,
  FieldLabel,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@getnothing/ui';
import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';

import './_site.css';

export interface IconMeta {
  name: string;
  componentName: string;
  category: string;
  tags: string[];
  variants: string[];
}

// The catalog's words in each language. Icon names, tags and style names stay English, as `metadata.json` and the
// `variant` prop write them; so do the example searches, since the search reads those tags. A category's label falls
// back to its id.
const en = {
  copied: 'Copied',
  copyName: 'Copy name',
  copyJsx: 'Copy JSX',
  copySvg: 'Copy SVG',
  search: 'Search',
  placeholder: 'arrow, chat, money…',
  category: 'Category',
  allCategories: 'All categories',
  categories: {} as Partial<Record<string, string>>,
  count: (count: number) => (count === 1 ? '1 icon' : `${count.toLocaleString('en-US')} icons`),
  style: 'Style',
  grid: (style: string) => `Icons, ${style}`,
  more: 'Show more icons',
};
type Copy = typeof en;

const fr: Copy = {
  copied: 'Copié',
  copyName: 'Copier le nom',
  copyJsx: 'Copier le JSX',
  copySvg: 'Copier le SVG',
  search: 'Rechercher',
  placeholder: 'arrow, chat, money…',
  category: 'Catégorie',
  allCategories: 'Toutes les catégories',
  categories: {
    arrows: 'Flèches',
    brand: 'Marques',
    commerce: 'Commerce',
    communications: 'Communication',
    design: 'Design',
    editor: 'Édition de texte',
    finances: 'Finances',
    games: 'Jeux',
    'health-wellness': 'Santé et bien-être',
    'maps-travel': 'Cartes et voyages',
    media: 'Médias',
    nature: 'Nature',
    objects: 'Objets',
    office: 'Bureau',
    people: 'Personnes',
    system: 'Système',
    'technology-development': 'Technologie et développement',
    weather: 'Météo',
  },
  count: (count) => `${count.toLocaleString('fr-FR')} ${count < 2 ? 'icône' : 'icônes'}`,
  style: 'Style',
  grid: (style) => `Icônes, ${style}`,
  more: 'Afficher plus d’icônes',
};

const es: Copy = {
  copied: 'Copiado',
  copyName: 'Copiar el nombre',
  copyJsx: 'Copiar el JSX',
  copySvg: 'Copiar el SVG',
  search: 'Buscar',
  placeholder: 'arrow, chat, money…',
  category: 'Categoría',
  allCategories: 'Todas las categorías',
  categories: {
    arrows: 'Flechas',
    brand: 'Marcas',
    commerce: 'Comercio',
    communications: 'Comunicación',
    design: 'Diseño',
    editor: 'Edición de texto',
    finances: 'Finanzas',
    games: 'Juegos',
    'health-wellness': 'Salud y bienestar',
    'maps-travel': 'Mapas y viajes',
    media: 'Multimedia',
    nature: 'Naturaleza',
    objects: 'Objetos',
    office: 'Oficina',
    people: 'Personas',
    system: 'Sistema',
    'technology-development': 'Tecnología y desarrollo',
    weather: 'Clima',
  },
  count: (count) => `${count.toLocaleString('es-ES')} ${count === 1 ? 'icono' : 'iconos'}`,
  style: 'Estilo',
  grid: (style) => `Iconos, ${style}`,
  more: 'Mostrar más iconos',
};

const COPY = { en, fr, es };

const STYLES = ['thin', 'light', 'regular', 'bold', 'fill', 'duotone'] as const;
type Style = (typeof STYLES)[number];
/** Icons rendered at once: the first batch is prerendered, the next ones load as the reader scrolls. */
const BATCH = 96;

function matches(icon: IconMeta, query: string): boolean {
  if (query === '') return true;
  return icon.name.includes(query) || icon.tags.some((tag) => tag.includes(query));
}

function CopyButton({ label, text }: { label: string; text: () => string }) {
  const copy = COPY[useI18n().locale];
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);
  return (
    <Button
      size="sm"
      variant="soft"
      onClick={() => {
        navigator.clipboard.writeText(text()).then(
          () => setCopied(true),
          () => undefined,
        );
      }}
    >
      {copied ? copy.copied : label}
    </Button>
  );
}

function IconCard({ icon, style }: { icon: IconMeta; style: Style }) {
  const copy = COPY[useI18n().locale];
  const drawing = useRef<HTMLSpanElement>(null);
  const jsx = style === 'regular' ? `<${icon.componentName} />` : `<${icon.componentName} variant="${style}" />`;
  return (
    <li>
      <Popover>
        <PopoverTrigger asChild>
          <button type="button" className="site-icon" aria-label={`${icon.name}, ${style}`}>
            <Icon
              name={icon.name as IconName}
              variant={style}
              size={28}
              fallback={<span className="site-icon-slot" />}
            />
            <span className="site-icon-name" aria-hidden="true">
              {icon.name}
            </span>
          </button>
        </PopoverTrigger>
        <PopoverContent className="site-icon-detail" aria-label={`${icon.componentName}, ${style}`}>
          <span ref={drawing} className="site-icon-large">
            <Icon name={icon.name as IconName} variant={style} size={48} />
          </span>
          <p className="site-icon-title">
            <code>{icon.componentName}</code>
          </p>
          <p className="site-icon-meta">
            {icon.category} · {icon.tags.slice(0, 6).join(', ')}
          </p>
          <div className="site-icon-actions">
            <CopyButton label={copy.copyName} text={() => icon.name} />
            <CopyButton label={copy.copyJsx} text={() => jsx} />
            <CopyButton label={copy.copySvg} text={() => drawing.current?.innerHTML ?? ''} />
          </div>
        </PopoverContent>
      </Popover>
    </li>
  );
}

/** Every icon in every style: search, a style switch, a category filter and copy actions. */
export default function Catalog({ metadata }: { metadata: { default: IconMeta[] } }) {
  const { locale } = useI18n();
  const copy = COPY[locale];
  const icons = metadata.default;
  // In alphabetical order of what the reader sees: the label in the page's language.
  const categories = useMemo(
    () =>
      [...new Set(icons.map((icon) => icon.category))]
        .map((id) => ({ id, label: COPY[locale].categories[id] ?? id }))
        .sort((a, b) => a.label.localeCompare(b.label, locale)),
    [icons, locale],
  );
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [style, setStyle] = useState<Style>('regular');
  const [limit, setLimit] = useState(BATCH);
  const deferred = useDeferredValue(query.trim().toLowerCase());

  const found = useMemo(
    () => icons.filter((icon) => (category === '' || icon.category === category) && matches(icon, deferred)),
    [icons, category, deferred],
  );
  useEffect(() => setLimit(BATCH), [deferred, category]);

  // The next batch renders when the end of the grid comes near.
  const sentinel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = sentinel.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setLimit((current) => current + BATCH);
      },
      { rootMargin: '600px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [found.length]);

  const shown = found.slice(0, limit);
  return (
    <div className="site-catalog">
      <div className="site-catalog-filters">
        <Field>
          <FieldLabel>{copy.search}</FieldLabel>
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={copy.placeholder}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="site-category">{copy.category}</FieldLabel>
          <select
            id="site-category"
            className="site-select"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">{copy.allCategories}</option>
            {categories.map(({ id, label }) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <p role="status" className="site-catalog-count">
        {copy.count(found.length)}
      </p>
      <Tabs value={style} onValueChange={(value) => setStyle(value as Style)}>
        <TabsList aria-label={copy.style}>
          {STYLES.map((name) => (
            <TabsTrigger key={name} value={name}>
              {name[0]?.toUpperCase()}
              {name.slice(1)}
            </TabsTrigger>
          ))}
        </TabsList>
        {STYLES.map((name) => (
          <TabsContent key={name} value={name}>
            {name === style && (
              <ul className="site-icon-grid" aria-label={copy.grid(name)}>
                {shown.map((icon) => (
                  <IconCard key={icon.name} icon={icon} style={name} />
                ))}
              </ul>
            )}
          </TabsContent>
        ))}
      </Tabs>
      {shown.length < found.length && (
        <div ref={sentinel} className="site-catalog-more">
          <Button variant="outline" onClick={() => setLimit((current) => current + BATCH)}>
            {copy.more}
          </Button>
        </div>
      )}
    </div>
  );
}
