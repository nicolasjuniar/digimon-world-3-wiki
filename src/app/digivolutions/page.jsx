import Link from 'next/link';
import { ArrowRight, Dna } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';
import SectionCard from '@/components/SectionCard';
import { digivolutions } from '@/lib/data';

export const metadata = {
  title: 'Digivolutions',
  description: 'Digivolution charts for all seven starter Digimon in Digimon World 3.',
};

const COLORS = ['var(--danger)', 'var(--gold)', 'var(--accent)', '#a97be8', 'var(--success)', '#e0a93b', '#7aa8ff'];

export default function DigivolutionsIndex() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Digivolutions' }]} />
      <PageHero
        eyebrow="Digimon database"
        title="Digivolution Charts"
        description="All seven starter Digimon can reach the same 44 digivolutions — but each one follows its own unique tree. Choose a starter below to see every form, requirement and level."
        icon={Dna}
        image="/images/digivolutions.webp"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {digivolutions.map((entry, i) => (
          <SectionCard
            key={entry.slug}
            href={`/digivolutions/${entry.slug}/`}
            title={entry.title}
            description={`The complete ${entry.title} digivolution tree, including requirements and resulting forms.`}
            icon={Dna}
            accent={COLORS[i % COLORS.length]}
          />
        ))}
      </div>

      <div className="panel mt-6 p-5 sm:p-6">
        <h2 className="section-title mb-3">About digivolution in Digimon World 3</h2>
        <div className="prose-wiki">
          <p>
            Digivolution is tied to your Digimon&apos;s level, stats and the path you choose during training.
            Level your Rookie partner up to unlock Champion forms, then meet the requirements for Ultimate and
            Mega digivolutions. Every starter has access to the same pool of 44 forms, but the routes differ —
            some reach Omnimon or Imperialdramon earlier than others.
          </p>
          <p>
            Not sure which partner to pick? The{' '}
            <Link href="/walkthrough/part-1/" className="font-semibold text-accent hover:text-gold">
              starter pack guide in Walkthrough Part 1 <ArrowRight size={12} className="inline" />
            </Link>{' '}
            compares all seven starters, their growth rates and their best digivolution branches.
          </p>
        </div>
      </div>
    </>
  );
}
