import Link from 'next/link';
import { ArrowRight, Library } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageHero from '@/components/PageHero';

export const metadata = {
  title: 'Sources & Credits',
  description: 'The reference sources used to build the Digimon World 3 Wiki.',
};

const SOURCES = [
  {
    name: 'StratsWiki — Digimon World 3',
    url: 'https://stratswiki.com/digimon-world-3/',
    desc: 'Primary source for the 25-part walkthrough, game mechanics, digivolution charts, item tables, epic weapon quests and side-quest guides.',
  },
  {
    name: 'Wikimon — Digimon World 3: The Door of A New Adventure',
    url: 'https://wikimon.net/Digimon_World_3',
    desc: 'Source for the game information, story, gameplay rules, Digimon roster, card list, locations, characters, reception and trivia.',
  },
  {
    name: 'Wikipedia — Digimon World 3',
    url: 'https://en.wikipedia.org/wiki/Digimon_World_3',
    desc: 'Additional background information on development, release and reception.',
  },
  {
    name: 'GameFAQs — Digimon World 3 guides',
    url: 'https://gamefaqs.gamespot.com/ps/562323-digimon-world-3/faqs',
    desc: 'Community FAQ hub consulted for cross-checking guide topics.',
  },
];

export default function SourcesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Sources & Credits' }]} />
      <PageHero
        eyebrow="References"
        title="Sources & Credits"
        description="This wiki compiles and reorganizes information from the following community references. Full credit goes to the original authors and maintainers."
        icon={Library}
      />

      <div className="space-y-3">
        {SOURCES.map((source) => (
          <div key={source.name} className="panel flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-ink">{source.name}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{source.desc}</p>
            </div>
            <span className="chip shrink-0 self-start !text-[11px]">{source.url.replace(/^https?:\/\//, '')}</span>
          </div>
        ))}
      </div>

      <div className="panel mt-6 p-5 sm:p-6">
        <h2 className="section-title mb-3">Trademarks & licensing</h2>
        <p className="text-sm leading-relaxed text-muted">
          Digimon and all related names, marks and imagery are trademarks of Bandai Namco Entertainment. This
          wiki is an unofficial fan project and is not affiliated with or endorsed by Bandai Namco. Guide text
          is adapted from the community sources listed above and is presented here for player reference.
        </p>
        <Link href="/about/" className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:text-gold">
          About this wiki <ArrowRight size={13} />
        </Link>
      </div>
    </>
  );
}
