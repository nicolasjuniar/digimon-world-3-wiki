import Link from 'next/link';
import { ArrowRight, Trophy } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';
import SectionCard from '@/components/SectionCard';
import { extras } from '@/lib/data';

export const metadata = {
  title: 'Extras & Side-Quests',
  description: 'Optional bosses, postgame challenges and side quests in Digimon World 3.',
};

const DESCRIPTIONS = {
  'optional-bosses': 'Powerful optional enemies, where to find them and what they drop.',
  'legendary-gym': 'The ultimate postgame gym challenge and how to reach it.',
};

export default function ExtrasIndex() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Extras & Side-Quests' }]} />
      <PageHero
        eyebrow="Optional content"
        title="Extras & Side-Quests"
        description="Digimon World 3 has a wealth of content beyond the main story. Use these guides to track down optional bosses and take on the postgame Legendary Gym."
        icon={Trophy}
        image="/images/extras.webp"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {extras.map((entry) => (
          <SectionCard
            key={entry.slug}
            href={`/extras/${entry.slug}/`}
            title={entry.title}
            description={DESCRIPTIONS[entry.slug]}
            icon={Trophy}
            accent="var(--gold)"
          />
        ))}
      </div>

      <div className="panel mt-6 p-5 sm:p-6">
        <h2 className="section-title mb-3">After you beat the game</h2>
        <div className="prose-wiki">
          <p>
            Finishing the main story does not end the adventure. New areas, stronger enemies and special
            challenges open up in the postgame. The{' '}
            <Link href="/extras/legendary-gym/" className="font-semibold text-accent hover:text-gold">
              Legendary Gym <ArrowRight size={12} className="inline" />
            </Link>{' '}
            is the ultimate test for a fully trained team, while the optional bosses drop some of the rarest
            equipment in the game.
          </p>
        </div>
      </div>
    </>
  );
}
