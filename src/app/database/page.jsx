import Link from 'next/link';
import { ArrowRight, Database } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';
import SectionCard from '@/components/SectionCard';
import { database, DB_SECTIONS } from '@/lib/data';

export const metadata = {
  title: 'Database',
  description: 'Digimon roster, card list, locations, characters and trivia for Digimon World 3.',
};

const ICONS = {
  digimon: Database,
  cards: Database,
  locations: Database,
  characters: Database,
  trivia: Database,
};

export default function DatabaseIndex() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Database' }]} />
      <PageHero
        eyebrow="Game data"
        title="Digimon World 3 Database"
        description="Reference lists pulled from the game itself: every obtainable Digimon, the full card collection, all locations, the cast of characters and development trivia."
        icon={Database}
        image="/images/database.webp"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {database.map((entry) => {
          const meta = DB_SECTIONS.find((section) => section.href === `/database/${entry.slug}/`);
          return (
            <SectionCard
              key={entry.slug}
              href={`/database/${entry.slug}/`}
              title={entry.title}
              description={meta?.description}
              icon={ICONS[entry.slug] || Database}
              accent="var(--accent)"
            />
          );
        })}
      </div>

      <div className="panel mt-6 p-5 sm:p-6">
        <h2 className="section-title mb-3">Looking for something specific?</h2>
        <p className="text-sm leading-relaxed text-muted">
          Use the{' '}
          <Link href="/search/" className="font-semibold text-accent hover:text-gold">
            wiki search <ArrowRight size={12} className="inline" />
          </Link>{' '}
          to find a Digimon, card, location or technique across every page — including the walkthrough and item
          databases.
        </p>
      </div>
    </>
  );
}
