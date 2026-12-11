'use client';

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

const STYLES = ['thin', 'light', 'regular', 'bold', 'fill', 'duotone'] as const;
type Style = (typeof STYLES)[number];
/** Icons rendered at once: the first batch is prerendered, the next ones load as the reader scrolls. */
const BATCH = 96;

function matches(icon: IconMeta, query: string): boolean {
  if (query === '') return true;
  return icon.name.includes(query) || icon.tags.some((tag) => tag.includes(query));
}

function CopyButton({ label, text }: { label: string; text: () => string }) {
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
      {copied ? 'Copied' : label}
    </Button>
  );
}

function IconCard({ icon, style }: { icon: IconMeta; style: Style }) {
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
            <CopyButton label="Copy name" text={() => icon.name} />
            <CopyButton label="Copy JSX" text={() => jsx} />
            <CopyButton label="Copy SVG" text={() => drawing.current?.innerHTML ?? ''} />
          </div>
        </PopoverContent>
      </Popover>
    </li>
  );
}

/** Every icon in every style: search, a style switch, a category filter and copy actions. */
export default function Catalog({ metadata }: { metadata: { default: IconMeta[] } }) {
  const icons = metadata.default;
  const categories = useMemo(() => [...new Set(icons.map((icon) => icon.category))].sort(), [icons]);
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
          <FieldLabel>Search</FieldLabel>
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="arrow, chat, money…"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="site-category">Category</FieldLabel>
          <select
            id="site-category"
            className="site-select"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <p role="status" className="site-catalog-count">
        {found.length === 1 ? '1 icon' : `${found.length.toLocaleString('en-US')} icons`}
      </p>
      <Tabs value={style} onValueChange={(value) => setStyle(value as Style)}>
        <TabsList aria-label="Style">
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
              <ul className="site-icon-grid" aria-label={`Icons, ${name}`}>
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
            Show more icons
          </Button>
        </div>
      )}
    </div>
  );
}
