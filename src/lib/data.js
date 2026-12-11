import walkthrough from '@/data/walkthrough.json';
import mechanics from '@/data/mechanics.json';
import digivolutions from '@/data/digivolutions.json';
import items from '@/data/items.json';
import extras from '@/data/extras.json';
import references from '@/data/references.json';
import database from '@/data/database.json';
import overview from '@/data/overview.json';
import epicWeapons from '@/data/epic-weapons.json';

export { walkthrough, mechanics, digivolutions, items, extras, references, database, overview, epicWeapons };

export const DB_SECTIONS = [
  { href: '/database/digimon/', label: 'Digimon Roster', description: 'Obtainable, enemy and NPC Digimon.' },
  { href: '/database/cards/', label: 'Card Battle & Cards', description: 'Rules, card types and the full card list.' },
  { href: '/database/locations/', label: 'Locations', description: 'Every server, sector and dungeon.' },
  { href: '/database/characters/', label: 'Characters', description: 'Heroes, supporters and villains.' },
  { href: '/database/trivia/', label: 'Trivia & Reception', description: 'Development notes, sales and trivia.' },
];

export const SECTIONS = [
  {
    href: '/walkthrough/',
    label: 'Walkthrough',
    description: 'A complete, step-by-step guide from the very first battle to Galacticmon.',
    count: `${walkthrough.length} parts`,
    color: 'var(--accent)',
  },
  {
    href: '/mechanics/',
    label: 'Game Mechanics',
    description: 'Attributes, gyms, bosses and the systems behind every battle.',
    count: `${mechanics.length} guides`,
    color: 'var(--gold)',
  },
  {
    href: '/digivolutions/',
    label: 'Digivolutions',
    description: 'Every digivolution path for all seven starter Digimon.',
    count: `${digivolutions.length} trees`,
    color: 'var(--success)',
  },
  {
    href: '/items/',
    label: 'Items & Equipment',
    description: 'Weapons, shields, gear, consumables and epic weapons.',
    count: `${items.length} categories`,
    color: 'var(--danger)',
  },
  {
    href: '/extras/',
    label: 'Extras & Side-Quests',
    description: 'Optional bosses and the postgame Legendary Gym.',
    count: `${extras.length} guides`,
    color: '#a97be8',
  },
  {
    href: '/database/',
    label: 'Database',
    description: 'Digimon roster, cards, locations, characters and trivia.',
    count: `${database.length} pages`,
    color: '#7aa8ff',
  },
  {
    href: '/overview/',
    label: 'Game Overview',
    description: 'Release information, story, setting and gameplay fundamentals.',
    count: 'Guide',
    color: '#e08a5b',
  },
];

export const findBySlug = (collection, slug) => collection.find((entry) => entry.slug === slug);

export function getToc(content) {
  if (!content) return [];
  return content
    .split('\n')
    .filter((line) => /^##\s+/.test(line))
    .map((line) => {
      const label = line.replace(/^##\s+/, '').trim();
      return { label, id: slugify(label) };
    });
}

export function slugify(value = '') {
  return value
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function searchAll(query = '') {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];

  const pool = [
    ...walkthrough.map((p) => ({
      title: `Part ${p.number}: ${p.subtitle}`,
      href: `/walkthrough/${p.slug}/`,
      category: 'Walkthrough',
      content: p.content,
    })),
    ...mechanics.map((p) => ({
      title: p.title,
      href: `/mechanics/${p.slug}/`,
      category: 'Mechanics',
      content: p.content,
    })),
    ...digivolutions.map((p) => ({
      title: p.title,
      href: `/digivolutions/${p.slug}/`,
      category: 'Digivolutions',
      content: p.content,
    })),
    ...items.map((p) => ({
      title: p.title,
      href: `/items/${p.slug}/`,
      category: 'Items',
      content: p.content,
    })),
    ...extras.map((p) => ({
      title: p.title,
      href: `/extras/${p.slug}/`,
      category: 'Extras',
      content: p.content,
    })),
    ...epicWeapons.map((p) => ({
      title: p.title,
      href: `/items/epic-weapons/${p.slug}/`,
      category: 'Epic Weapons',
      content: p.content,
    })),
    ...database.map((p) => ({
      title: p.title,
      href: `/database/${p.slug}/`,
      category: 'Database',
      content: p.content,
    })),
    {
      title: 'Game Overview',
      href: '/overview/',
      category: 'Overview',
      content: overview.content,
    },
  ];

  return pool
    .map((entry) => {
      const haystack = `${entry.title} ${entry.content}`.toLowerCase();
      const index = haystack.indexOf(needle);
      if (index === -1) return null;
      const start = Math.max(0, index - 70);
      const snippet = entry.content.slice(start, start + 220).replace(/\s+/g, ' ').trim();
      return { ...entry, snippet: `${start > 0 ? '…' : ''}${snippet}…` };
    })
    .filter(Boolean)
    .sort((a, b) => a.title.localeCompare(b.title));
}
