// The home's live demo, an icon bench: forty real components on one wall, switched between the six styles and
// resized live. The wall is prerendered SVG; the readout gives the JSX of the icon under the pointer or the focus.
import { useI18n } from '@getnothing/docs';
import {
  AcornIcon,
  AnchorIcon,
  AtomIcon,
  BellIcon,
  BirdIcon,
  BookOpenIcon,
  CameraIcon,
  CampfireIcon,
  CatIcon,
  CloudSunIcon,
  CoffeeIcon,
  CompassIcon,
  FeatherIcon,
  FlaskIcon,
  FlowerLotusIcon,
  GearIcon,
  GhostIcon,
  GlobeHemisphereWestIcon,
  HeartIcon,
  HourglassIcon,
  KeyIcon,
  LeafIcon,
  LightbulbIcon,
  LightningIcon,
  MagicWandIcon,
  MagnifyingGlassIcon,
  MapTrifoldIcon,
  MinusIcon,
  MoonStarsIcon,
  MountainsIcon,
  MusicNotesIcon,
  PaletteIcon,
  PaperPlaneTiltIcon,
  PlanetIcon,
  PlusIcon,
  PuzzlePieceIcon,
  RocketLaunchIcon,
  ShieldCheckIcon,
  SnowflakeIcon,
  StarIcon,
  SunIcon,
  TreeIcon,
  WavesIcon,
  type IconProps,
} from '@getnothing/icons';
import { Field, FieldLabel, IconButton, Input, Tabs, TabsContent, TabsList, TabsTrigger } from '@getnothing/ui';
import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react';

/** The six styles every icon is drawn in, in the order of the `variant` type. */
const STYLES = ['thin', 'light', 'regular', 'bold', 'fill', 'duotone'] as const;
type Style = (typeof STYLES)[number];
const SIZES = [16, 20, 24, 32, 40, 48] as const;

// The bench's words in each language. Icon names, style names and the JSX stay English; so do the example searches,
// since the search reads the English tags of `dist/metadata.json`.
const en = {
  /** `dist/metadata.json` holds 1,512 entries, each with the six styles. */
  library: '1,512 icons',
  wall: (style: string) => `Icons, ${style}`,
  empty: (query: string, library: string): ReactNode => (
    <>
      Nothing on this bench matches “{query}”. The <a href="catalog/">catalog</a> searches all {library}.
    </>
  ),
  style: 'Style',
  search: 'Search the bench',
  placeholder: 'weather, night, security…',
  count: (found: number, total: number) => `${found} of ${total}`,
  size: 'Size',
  smaller: 'Smaller',
  larger: 'Larger',
  libraryLabel: 'Library',
  icon: 'Icon',
  copied: 'Copied',
  copyHint: 'JSX · click to copy',
};
type Copy = typeof en;

const fr: Copy = {
  library: '1\u00a0512 icônes',
  wall: (style) => `Icônes, ${style}`,
  empty: (query, library) => (
    <>
      Aucune icône du banc ne correspond à « {query} ». Le <a href="catalog/">catalogue</a> cherche parmi les {library}.
    </>
  ),
  style: 'Style',
  search: 'Rechercher sur le banc',
  placeholder: 'weather, night, security…',
  count: (found, total) => `${found} sur ${total}`,
  size: 'Taille',
  smaller: 'Plus petit',
  larger: 'Plus grand',
  libraryLabel: 'Bibliothèque',
  icon: 'Icône',
  copied: 'Copié',
  copyHint: 'JSX · cliquez pour copier',
};

const es: Copy = {
  library: '1512 iconos',
  wall: (style) => `Iconos, ${style}`,
  empty: (query, library) => (
    <>
      Ningún icono del banco coincide con «{query}». El <a href="catalog/">catálogo</a> busca entre los {library}.
    </>
  ),
  style: 'Estilo',
  search: 'Buscar en el banco',
  placeholder: 'weather, night, security…',
  count: (found, total) => `${found} de ${total}`,
  size: 'Tamaño',
  smaller: 'Más pequeño',
  larger: 'Más grande',
  libraryLabel: 'Biblioteca',
  icon: 'Icono',
  copied: 'Copiado',
  copyHint: 'JSX · haz clic para copiar',
};

const COPY = { en, fr, es };

/** The bench: name and searchable words (category, then tags) as `dist/metadata.json` gives them. */
const BENCH: Array<[ComponentType<IconProps>, string, string]> = [
  [AcornIcon, 'acorn', 'finances savings nut vegetable veggies food'],
  [AnchorIcon, 'anchor', 'communications nautical boats ships hope safety'],
  [AtomIcon, 'atom', 'technology-development atomic nucleus nuclear reactor science'],
  [BellIcon, 'bell', 'system alarm notifications times timer clock'],
  [BirdIcon, 'bird', 'nature animals pets'],
  [BookOpenIcon, 'book-open', 'office reading reader novel story library'],
  [CameraIcon, 'camera', 'media photography pictures lens'],
  [CampfireIcon, 'campfire', 'nature camping flame bonfire outdoors'],
  [CatIcon, 'cat', 'nature pets animals kitty kitten'],
  [CloudSunIcon, 'cloud-sun', 'weather meteorology cloudy partly cloudy partly sunny'],
  [CoffeeIcon, 'coffee', 'commerce tea java beverages drinks cafe'],
  [CompassIcon, 'compass', 'maps-travel navigation directions maps safari apple'],
  [FeatherIcon, 'feather', 'nature bird'],
  [FlaskIcon, 'flask', 'technology-development beaker science chemistry experiment erlenmeyer'],
  [FlowerLotusIcon, 'flower-lotus', 'nature plants green environmental spirituality'],
  [GearIcon, 'gear', 'system settings setup preferences cogs'],
  [GhostIcon, 'ghost', 'games pac-man spirit scary halloween'],
  [GlobeHemisphereWestIcon, 'globe-hemisphere-west', 'maps-travel world earth global planet circle'],
  [HeartIcon, 'heart', 'communications wellness love healthy like favorites'],
  [HourglassIcon, 'hourglass', 'system times timer alarms clock schedule'],
  [KeyIcon, 'key', 'objects padlock security secured authentication authenticated'],
  [LeafIcon, 'leaf', 'nature plants trees branches leaves nodes'],
  [LightbulbIcon, 'lightbulb', 'system flashlight bulbs lighting led energy'],
  [LightningIcon, 'lightning', 'weather meteorology stormy thunderstorm thunderbolt charged'],
  [MagicWandIcon, 'magic-wand', 'design selection wizard games'],
  [MapTrifoldIcon, 'map-trifold', 'maps-travel maps places locations cartography geography'],
  [MoonStarsIcon, 'moon-stars', 'nature night evening clear sleep snooze'],
  [MountainsIcon, 'mountains', 'nature hills outdoors terrain geology adventure'],
  [MusicNotesIcon, 'music-notes', 'media songs audio playlist albums'],
  [PaperPlaneTiltIcon, 'paper-plane-tilt', 'communications mail email send sent messages'],
  [PaletteIcon, 'palette', 'design paint colors color picker arts'],
  [PlanetIcon, 'planet', 'nature saturn world globe astronomy space'],
  [PuzzlePieceIcon, 'puzzle-piece', 'games board game element component extension plugin'],
  [RocketLaunchIcon, 'rocket-launch', 'technology-development spaceship flying blastoff deployment rocketship'],
  [ShieldCheckIcon, 'shield-check', 'system badge security defense authentication authenticated'],
  [SnowflakeIcon, 'snowflake', 'weather meteorology snowy snowing snowstorm'],
  [StarIcon, 'star', 'communications rate ratings favorites favorited'],
  [SunIcon, 'sun', 'nature day daytime daylight clear sunny'],
  [TreeIcon, 'tree', 'nature plants branches leaves green environmental'],
  [WavesIcon, 'waves', 'nature ocean tides surf'],
];

/** `paper-plane-tilt` → `PaperPlaneTiltIcon`, the export's name. */
function componentName(name: string): string {
  return `${name.replace(/(^|-)(\w)/g, (_, __, letter: string) => letter.toUpperCase())}Icon`;
}

/** The JSX that draws what the bench shows: `variant` only when it is not the default. */
function jsx(name: string, style: Style, size: number): string {
  return `<${componentName(name)}${style === 'regular' ? '' : ` variant="${style}"`} size={${size}} />`;
}

function Wall({
  icons,
  style,
  size,
  current,
  onCurrent,
  onCopy,
}: {
  icons: typeof BENCH;
  style: Style;
  size: number;
  current: string;
  onCurrent: (name: string) => void;
  onCopy: (name: string) => void;
}) {
  const text = COPY[useI18n().locale];
  // One tab stop for the whole wall: the arrow keys move between icons (APG toolbar, wrapped on rows).
  const [active, setActive] = useState(0);
  const wall = useRef<HTMLDivElement>(null);
  const stop = Math.min(active, icons.length - 1);

  const move = (event: KeyboardEvent<HTMLDivElement>) => {
    const cells = [...(wall.current?.querySelectorAll<HTMLButtonElement>('button') ?? [])];
    const top = cells[0]?.offsetTop;
    const columns = Math.max(1, cells.filter((cell) => cell.offsetTop === top).length);
    const steps: Record<string, number> = {
      ArrowRight: 1,
      ArrowLeft: -1,
      ArrowDown: columns,
      ArrowUp: -columns,
      Home: -cells.length,
      End: cells.length,
    };
    const step = steps[event.key];
    if (step === undefined) return;
    event.preventDefault();
    const next = Math.min(cells.length - 1, Math.max(0, stop + step));
    setActive(next);
    cells[next]?.focus();
  };

  return (
    <div
      ref={wall}
      role="toolbar"
      aria-label={text.wall(style)}
      className="icons-demo-wall"
      style={{ '--icons-demo-size': `${size}px` } as CSSProperties}
      onKeyDown={move}
    >
      {icons.map(([Glyph, name], index) => (
        <button
          key={name}
          type="button"
          className="icons-demo-cell"
          aria-label={name}
          tabIndex={index === stop ? 0 : -1}
          data-highlighted={name === current ? '' : undefined}
          style={{ '--icons-demo-index': index } as CSSProperties}
          onPointerEnter={() => onCurrent(name)}
          onFocus={() => {
            setActive(index);
            onCurrent(name);
          }}
          onClick={() => onCopy(name)}
        >
          <Glyph variant={style} size={size} />
        </button>
      ))}
    </div>
  );
}

export default function Demo() {
  const text = COPY[useI18n().locale];
  const [style, setStyle] = useState<Style>('regular');
  const [step, setStep] = useState(3);
  const [query, setQuery] = useState('');
  const [pointed, setPointed] = useState('lightning');
  const [copied, setCopied] = useState(false);
  const size = SIZES[step] ?? 32;

  const words = query.trim().toLowerCase();
  const found = BENCH.filter(([, name, tags]) => words === '' || name.includes(words) || tags.includes(words));
  // The readout follows the pointer and the focus; when a search hides that icon, it falls back to the first match.
  const current = found.some(([, name]) => name === pointed) ? pointed : (found[0]?.[1] ?? '');

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = (name: string) => {
    navigator.clipboard?.writeText(jsx(name, style, size)).then(
      () => setCopied(true),
      () => undefined,
    );
  };

  let wall: ReactNode = <p className="icons-demo-empty">{text.empty(query.trim(), text.library)}</p>;
  if (found.length > 0) {
    wall = <Wall icons={found} style={style} size={size} current={current} onCurrent={setPointed} onCopy={copy} />;
  }

  return (
    <Tabs
      className="icons-demo"
      value={style}
      onValueChange={(value) => setStyle(value as Style)}
      variant="pills"
      size="sm"
    >
      <div className="icons-demo-styles" data-nd-part="1">
        <TabsList aria-label={text.style}>
          {STYLES.map((name) => (
            <TabsTrigger key={name} value={name}>
              {name}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      <div className="icons-demo-controls">
        <Field className="icons-demo-search">
          <FieldLabel>{text.search}</FieldLabel>
          <div data-nd-part="2">
            <Input
              type="search"
              size="sm"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={text.placeholder}
              startSlot={<MagnifyingGlassIcon aria-hidden />}
              endSlot={<output className="icons-demo-count">{text.count(found.length, BENCH.length)}</output>}
            />
          </div>
        </Field>
        <div className="icons-demo-size" data-nd-part="3" role="group" aria-label={text.size}>
          <IconButton
            aria-label={text.smaller}
            size="sm"
            variant="outline"
            tone="neutral"
            focusableWhenDisabled
            disabled={step === 0}
            onClick={() => setStep((value) => Math.max(0, value - 1))}
          >
            <MinusIcon variant="bold" />
          </IconButton>
          <output className="icons-demo-px">{size} px</output>
          <IconButton
            aria-label={text.larger}
            size="sm"
            variant="outline"
            tone="neutral"
            focusableWhenDisabled
            disabled={step === SIZES.length - 1}
            onClick={() => setStep((value) => Math.min(SIZES.length - 1, value + 1))}
          >
            <PlusIcon variant="bold" />
          </IconButton>
        </div>
      </div>

      {STYLES.map((name) => (
        <TabsContent
          key={name}
          value={name}
          className="icons-demo-panel"
          data-nd-part="4"
          tabIndex={found.length > 0 ? -1 : 0}
        >
          {name === style && wall}
        </TabsContent>
      ))}

      <dl className="nd-readout icons-demo-readout" data-nd-part="5">
        <div>
          <dt>{text.style}</dt>
          <dd>{style}</dd>
        </div>
        <div>
          <dt>{text.size}</dt>
          <dd>{size} px</dd>
        </div>
        <div>
          <dt>{text.libraryLabel}</dt>
          <dd>{text.library}</dd>
        </div>
        <div>
          <dt>{text.icon}</dt>
          <dd>{current || '—'}</dd>
        </div>
        <div className="icons-demo-jsx">
          <dt aria-live="polite">{copied ? text.copied : text.copyHint}</dt>
          <dd>
            <code>{current ? jsx(current, style, size) : '—'}</code>
          </dd>
        </div>
      </dl>
    </Tabs>
  );
}
