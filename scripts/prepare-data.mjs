import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'scraped');
const OUT = path.join(ROOT, 'src', 'data');
fs.mkdirSync(OUT, { recursive: true });

const WALKTHROUGH_TITLES = [
  'Getting Started',
  'MasterTyrannomon',
  'Going to the South Sector',
  "Recovering Sepkimon's Mask",
  'Obtaining the Suzaku Badge',
  'Asuka Admin Center & Agumon Suits',
  'DigiEgg of Sincerity & Submarimon',
  'Byakko City Fake Leader',
  'Mirage Tower & the Real Byakko Leader',
  'Dum Dum Factory',
  'Asuka Sewers & the Staff Pass',
  'The Game Master',
  'Accessing the Amaterasu Server',
  'The DigiEgg of Knowledge',
  'North Sector & Genbu Badge',
  'Kulon Mine & Kulon Pit',
  'Ice Dungeon',
  'Fire Dungeon',
  'Dark Dungeon',
  'Magasta Undersea Base',
  'The Remaining ID Passes',
  'Amaterasu Admin Center',
  'Preparing for the Final Battle',
  'Spy Satellite Gunslinger',
  'Defeating Galacticmon',
];

const read = (file) => {
  const p = path.join(SRC, file);
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
};

/** Map a source-site screenshot URL to the locally downloaded WebP copy. */
function localImage(url = '') {
  const match = url.match(
    /https?:\/\/(?:i\.)?stratswiki\.com\/?\/?images\/digimon-world-3\/(.+\.(?:jpg|jpeg|png|webp))$/i,
  );
  if (!match) return null;
  const local = `/images/dw3/${match[1].replace(/\.(jpg|jpeg|png|webp)$/i, '.webp')}`;
  return fs.existsSync(path.join(ROOT, 'public', local)) ? local : null;
}

/**
 * Strip the wiki chrome (navigation, footer, remote links) from a scraped page
 * and return clean markdown with screenshots pointing at local WebP files.
 */
function clean(raw) {
  if (!raw) return { title: '', content: '' };

  const lines = raw.split(/\r?\n/);

  // Start at the first real H1 (the page title), ignoring the site logo/header.
  let start = lines.findIndex((line) => /^#\s+\S/.test(line));
  if (start === -1) start = 0;
  const title = lines[start]?.replace(/^#\s+/, '').trim() || '';
  let body = lines.slice(start + 1);

  // Drop the "In: ..." breadcrumb line.
  body = body.filter((line) => !/^In:\s*\[/i.test(line.trim()));

  // Drop the auto-generated table of contents (up to the first H2).
  const tocIndex = body.findIndex((line) => /^Table of Contents/i.test(line.trim()));
  if (tocIndex !== -1) {
    const firstH2 = body.findIndex((line, i) => i > tocIndex && /^##\s+/.test(line));
    body = firstH2 === -1 ? body.slice(tocIndex + 1) : [...body.slice(0, tocIndex), ...body.slice(firstH2)];
  }

  // Stop at the first navigation/footer marker.
  const stopIndex = body.findIndex((line) =>
    /^\s*\[\s*!\[|^\s*\[Next\b|^\s*©\s*20\d\d|^\*\*General\*\*|^\*\*Legals\*\*/i.test(line),
  );
  if (stopIndex !== -1) body = body.slice(0, stopIndex);

  const cleaned = [];
  for (let i = 0; i < body.length; i += 1) {
    const line = body[i];
    const image = line.match(/^!\[([^\]]*)\]\(([^)]*)\)\s*$/);
    if (image) {
      const src = localImage(image[2]);
      // Full-width screenshot lines carry their caption on one of the next lines.
      const alt = image[1].replace(/\s*\/\s*Digimon World 3\s*$/i, '').trim();
      let lookahead = 0;
      while (lookahead < 3 && !(body[i + 1 + lookahead] || '').trim()) lookahead += 1;
      const next = (body[i + 1 + lookahead] || '').trim();
      if (alt && next === alt) i += lookahead + 1;
      if (src) cleaned.push(`![${alt}](${src})`);
      continue;
    }
    // Inline images (e.g. attribute icons inside tables) keep their local copy.
    const nextLine = line.replace(/!\[([^\]]*)\]\(([^)]*)\)/g, (full, alt, url) => {
      const src = localImage(url);
      return src ? `![${alt}](${src})` : '';
    });
    if (/^\|\s*\|?\s*$/.test(nextLine) && /^\|/.test(line)) continue;
    cleaned.push(nextLine);
  }

  let content = cleaned.join('\n');

  // Unescape markdown characters introduced by the scraper.
  content = content
    .replace(/\\([.\[\](){}<>_\-*#])/g, '$1')
    .replace(/ /g, ' ');

  // Rewrite source-site links to internal routes where possible.
  content = content
    .replace(/https:\/\/stratswiki\.com\/digimon-world-3\/walkthrough\/part-(\d+)\//g, '/walkthrough/part-$1/')
    .replace(/https:\/\/stratswiki\.com\/digimon-world-3\/game-mechanics\/([a-z-]+)\//g, '/mechanics/$1/')
    .replace(/https:\/\/stratswiki\.com\/digimon-world-3\/items\/([a-z-]+)\//g, '/items/$1/')
    .replace(/https:\/\/stratswiki\.com\/digimon-world-3\/extras\/([a-z-]+)\//g, '/extras/$1/')
    .replace(/https:\/\/stratswiki\.com\/digimon-world-3\/game-mechanics\//g, '/mechanics/')
    .replace(/https:\/\/stratswiki\.com\/digimon-world-3\/items\//g, '/items/')
    .replace(/https:\/\/stratswiki\.com\/digimon-world-3\/extras\//g, '/extras/')
    .replace(/https:\/\/stratswiki\.com\/digimon-world-3\/walkthrough\//g, '/walkthrough/')
    .replace(/https:\/\/stratswiki\.com\/digimon-world-3\//g, '/overview/');

  // Collapse excessive blank lines and trailing whitespace.
  content = content
    .split('\n')
    .map((line) => line.replace(/\s+$/, ''))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return { title, content };
}

const writeJson = (name, data) => {
  fs.writeFileSync(path.join(OUT, name), `${JSON.stringify(data, null, 2)}\n`);
};

/* ---------------------------------------------------------------- walkthrough */
const walkthrough = [];
for (let n = 1; n <= 25; n += 1) {
  const id = String(n).padStart(2, '0');
  const { title, content } = clean(read(`walkthrough-${id}.md`));
  walkthrough.push({
    number: n,
    slug: `part-${n}`,
    title: title || `Part ${n}`,
    subtitle: WALKTHROUGH_TITLES[n - 1] || '',
    content,
    source: `https://stratswiki.com/digimon-world-3/walkthrough/part-${n}/`,
  });
}
writeJson('walkthrough.json', walkthrough);

/* ------------------------------------------------------------------- mechanics */
const mechanicsFiles = [
  ['attributes', 'mechanics-attributes.md'],
  ['gyms', 'mechanics-gyms.md'],
  ['bosses', 'mechanics-bosses.md'],
];
const mechanics = mechanicsFiles.map(([slug, file]) => {
  const { title, content } = clean(read(file));
  return { slug, title: title || slug, content };
});
writeJson('mechanics.json', mechanics);

/* --------------------------------------------------------------- digivolutions */
const digivolutionFiles = [
  ['agumon', 'digivolution-agumon.md'],
  ['guilmon', 'digivolution-guilmon.md'],
  ['kotemon', 'digivolution-kotemon.md'],
  ['kumamon', 'digivolution-kumamon.md'],
  ['monmon', 'digivolution-monmon.md'],
  ['patamon', 'digivolution-patamon.md'],
  ['renamon', 'digivolution-renamon.md'],
];
const digivolutions = digivolutionFiles.map(([slug, file]) => {
  const { title, content } = clean(read(file));
  return { slug, title: title || slug, content };
});
writeJson('digivolutions.json', digivolutions);

/* ----------------------------------------------------------------------- items */
const itemFiles = [
  ['accessories', 'items-accessories.md', 'Accessories'],
  ['weapons-shields', 'items-weapons-shields.md', 'Weapons & Shields'],
  ['body-gear', 'items-body-gear.md', 'Body Gear'],
  ['consumables', 'items-consumables.md', 'Consumables'],
  ['epic-weapons', 'items-epic-weapons.md', 'Epic Weapons'],
  ['head-gear', 'items-head-gear.md', 'Head Gear'],
  ['important-items', 'items-important.md', 'Important Items'],
];
const items = itemFiles.map(([slug, file, title]) => {
  const parsed = clean(read(file));
  return { slug, title: parsed.title || title, content: parsed.content };
});
writeJson('items.json', items);

/* --------------------------------------------------------- epic weapon guides */
const epicWeaponFiles = [
  ['eternally', 'epic-eternally.md', 'Eternally'],
  ['invincible', 'epic-invincible.md', 'Invincible'],
  ['muramasa', 'epic-muramasa.md', 'Muramasa'],
  ['punishment', 'epic-punishment.md', 'Punishment'],
  ['super-nova', 'epic-super-nova.md', 'Super Nova'],
];
const epicWeapons = epicWeaponFiles.map(([slug, file, title]) => {
  const parsed = clean(read(file));
  return { slug, title: parsed.title || title, content: parsed.content };
});
writeJson('epic-weapons.json', epicWeapons);

/* ---------------------------------------------------------------------- extras */
const extraFiles = [
  ['optional-bosses', 'extras-optional-bosses.md', 'Optional Bosses'],
  ['legendary-gym', 'extras-legendary-gym.md', 'The Legendary Gym'],
];
const extras = extraFiles.map(([slug, file, title]) => {
  const parsed = clean(read(file));
  return { slug, title: parsed.title || title, content: parsed.content };
});
writeJson('extras.json', extras);

/* -------------------------------------------------------------- references */
const references = ['reference-wikipedia.md', 'reference-wikimon.md', 'reference-gamefaqs.md']
  .map((file) => {
    const raw = read(file);
    return { file, raw };
  })
  .filter((entry) => entry.raw && !/BLOCKED/i.test(entry.raw))
  .map(({ file, raw }) => ({ source: file, content: clean(raw).content }));
writeJson('references.json', references);

/* ------------------------------------------------- wikimon database & overview */
const tidy = (text) =>
  (text || '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\\([.\[\](){}<>_\-*#])/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\[\]\([^)]*\)/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/ /g, ' ')
    .trim();

const wikimonRaw = read('reference-wikimon.md');
const database = [];
let overviewContent = '';

if (wikimonRaw) {
  const allLines = wikimonRaw.split(/\r?\n/);
  const introStart = allLines.findIndex((line) => /^#\s+\*Digimon World 3/.test(line));
  const storyStart = allLines.findIndex((line) => /^#\s+Story\s*$/.test(line));
  const externalStart = allLines.findIndex((line) => /^#\s+External Links\s*$/.test(line));
  const end = externalStart === -1 ? allLines.length : externalStart;

  const intro = introStart !== -1 ? allLines.slice(introStart + 1, storyStart) : [];
  const body = allLines.slice(storyStart === -1 ? 0 : storyStart, end);

  // Split the page into its top-level Wikimon sections.
  const sections = [];
  let current = { title: '', lines: [] };
  for (const line of body) {
    if (/^#\s+/.test(line)) {
      if (current.lines.length) sections.push(current);
      current = { title: line.replace(/^#\s+/, '').trim(), lines: [] };
    } else if (current.title) {
      current.lines.push(line);
    }
  }
  if (current.lines.length) sections.push(current);

  const getSection = (name) => sections.find((section) => section.title === name)?.lines.join('\n').trim() || '';

  // Split the Digimon section into its sub-sections.
  const digimonLines = getSection('Digimon');
  const digimonParts = [];
  let digimonCurrent = { title: '', lines: [] };
  for (const line of digimonLines.split('\n')) {
    if (/^##\s+/.test(line)) {
      if (digimonCurrent.lines.length) digimonParts.push(digimonCurrent);
      digimonCurrent = { title: line.replace(/^##\s+/, '').trim(), lines: [] };
    } else if (digimonCurrent.title) {
      digimonCurrent.lines.push(line);
    }
  }
  if (digimonCurrent.lines.length) digimonParts.push(digimonCurrent);
  const getDigimonPart = (name) => digimonParts.find((part) => part.title === name)?.lines.join('\n').trim() || '';

  // The intro is curated in the page itself; keep the detailed sections here.
  overviewContent = [
    `## Story\n\n${tidy(getSection('Story'))}`,
    `## Gameplay\n\n${tidy(getSection('Gameplay'))}`,
  ]
    .filter(Boolean)
    .join('\n\n');

  const entries = [
    {
      slug: 'digimon',
      title: 'Digimon Roster',
      content: [
        ['Obtainable Digimon', getDigimonPart('Obtainable Digimon')],
        ['Enemy Digimon', getDigimonPart('Enemy Digimon')],
        ['Non-Playable Character Digimon', getDigimonPart('Non-Playable Character Digimon')],
      ]
        .filter(([, text]) => text)
        .map(([name, text]) => `## ${name}\n\n${text}`)
        .join('\n\n'),
    },
    {
      slug: 'cards',
      title: 'Obtainable Cards',
      content: `## Card Battle\n\n${tidy(getSection('Gameplay').split('## Digimon Stats')[1] || '')}\n\n## Obtainable Cards\n\n${getDigimonPart('Obtainable Cards')}`,
    },
    {
      slug: 'locations',
      title: 'Locations',
      content: tidy(getSection('Locations')),
    },
    {
      slug: 'characters',
      title: 'Characters',
      content: tidy(getSection('Characters')),
    },
    {
      slug: 'trivia',
      title: 'Trivia & Reception',
      content: [
        getSection('Reception') && `## Reception\n\n${getSection('Reception')}`,
        getSection('Trivia') && `## Trivia\n\n${getSection('Trivia')}`,
        getSection('Additional Information') && `## Additional Information\n\n${getSection('Additional Information')}`,
      ]
        .filter(Boolean)
        .join('\n\n'),
    },
  ];

  for (const entry of entries) {
    database.push({ slug: entry.slug, title: entry.title, content: tidy(entry.content) });
  }
}

writeJson('database.json', database);
fs.writeFileSync(path.join(OUT, 'overview.json'), `${JSON.stringify({ content: tidy(overviewContent) }, null, 2)}\n`);

/* ------------------------------------------------------------------- report */
const summary = {
  walkthrough: walkthrough.map((p) => ({ slug: p.slug, title: p.title, chars: p.content.length })),
  mechanics: mechanics.map((p) => ({ slug: p.slug, chars: p.content.length })),
  digivolutions: digivolutions.map((p) => ({ slug: p.slug, chars: p.content.length })),
  items: items.map((p) => ({ slug: p.slug, chars: p.content.length })),
  epicWeapons: epicWeapons.map((p) => ({ slug: p.slug, chars: p.content.length })),
  extras: extras.map((p) => ({ slug: p.slug, chars: p.content.length })),
  references: references.map((p) => ({ source: p.source, chars: p.content.length })),
};
console.log(JSON.stringify(summary, null, 2));
