import Link from 'next/link';
import { ArrowRight, Crown, Layers3, ScrollText, Swords } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';
import SectionCard from '@/components/SectionCard';
import { mechanics } from '@/lib/data';

export const metadata = {
  title: 'Game Mechanics',
  description: 'Attributes, gyms and main story bosses in Digimon World 3.',
};

const ICONS = {
  attributes: ScrollText,
  gyms: Crown,
  bosses: Swords,
};

const DESCRIPTIONS = {
  attributes: 'All 13 stats, what they do, and how they affect battles and tamer encounters.',
  gyms: 'Every gym, its leader, location and the rewards for defeating them.',
  bosses: 'Strategies and data for the main story bosses you must defeat to progress.',
};

export default function MechanicsIndex() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Game Mechanics' }]} />
      <PageHero
        eyebrow="Reference"
        title="Game Mechanics"
        description="Quick, detailed reference pages for the systems that drive Digimon World 3: stats, gyms and the bosses that stand in your way."
        icon={Layers3}
        image="/images/mechanics.webp"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mechanics.map((entry) => (
          <SectionCard
            key={entry.slug}
            href={`/mechanics/${entry.slug}/`}
            title={entry.title}
            description={DESCRIPTIONS[entry.slug]}
            icon={ICONS[entry.slug] || Layers3}
            accent={entry.slug === 'bosses' ? 'var(--danger)' : 'var(--gold)'}
          />
        ))}
      </div>

      <div className="panel mt-6 p-5 sm:p-6">
        <h2 className="section-title mb-3">How to use these guides</h2>
        <p className="text-sm leading-relaxed text-muted">
          The <strong className="text-ink">Attributes</strong> page explains each stat and elemental resistance,
          including how Speed lets a Digimon act twice in a turn and how Charisma affects NPC tamer battles.
          The <strong className="text-ink">Gyms</strong> page lists every gym challenge, while the
          <strong className="text-ink"> Main Story Bosses</strong> page collects the mandatory fights. For
          optional challenges after the story, see{' '}
          <Link href="/extras/optional-bosses/" className="font-semibold text-accent hover:text-gold">
            Optional Bosses <ArrowRight size={12} className="inline" />
          </Link>
          .
        </p>
      </div>
    </>
  );
}
