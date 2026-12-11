import Link from 'next/link';
import { ArrowRight, Package } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';
import SectionCard from '@/components/SectionCard';
import { items } from '@/lib/data';

export const metadata = {
  title: 'Items & Equipment',
  description: 'Every item, weapon, shield, gear and accessory in Digimon World 3.',
};

const ICONS = {
  accessories: Package,
  'weapons-shields': Package,
  'body-gear': Package,
  consumables: Package,
  'epic-weapons': Package,
  'head-gear': Package,
  'important-items': Package,
};

const DESCRIPTIONS = {
  accessories: 'Stat-boosting accessories you can buy, find or earn throughout the game.',
  'weapons-shields': 'Every standard weapon and shield, with attack, defense and special effects.',
  'body-gear': 'Body equipment and the defensive bonuses it provides.',
  consumables: 'Recovery items, status healers and other consumables for your Digimon.',
  'epic-weapons': 'The legendary weapons and the quests required to obtain them.',
  'head-gear': 'Head equipment that boosts your Digimon in battle.',
  'important-items': 'Key items needed to advance the story and unlock new areas.',
};

export default function ItemsIndex() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Items & Equipment' }]} />
      <PageHero
        eyebrow="Database"
        title="All Items & Equipment"
        description="Browse every item in Digimon World 3, sorted by category: consumables, weapons, shields, gear, accessories, key items and the epic weapons."
        icon={Package}
        image="/images/items.webp"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((entry) => (
          <SectionCard
            key={entry.slug}
            href={`/items/${entry.slug}/`}
            title={entry.title}
            description={DESCRIPTIONS[entry.slug]}
            icon={ICONS[entry.slug] || Package}
            accent={entry.slug === 'epic-weapons' ? 'var(--gold)' : 'var(--danger)'}
          />
        ))}
      </div>

      <div className="panel mt-6 p-5 sm:p-6">
        <h2 className="section-title mb-3">Shopping in Digimon World 3</h2>
        <div className="prose-wiki">
          <p>
            Most equipment is bought at shops in the four cities — Asuka, Seiryu, Suzaku and Byakko — or found
            in dungeons and reward chests. Epic weapons are the exception: each one requires a multi-step side
            quest. Key items are handed to you during the main story and cannot be purchased.
          </p>
          <p>
            Need the story context for a key item? The{' '}
            <Link href="/walkthrough/" className="font-semibold text-accent hover:text-gold">
              walkthrough <ArrowRight size={12} className="inline" />
            </Link>{' '}
            tells you exactly when and where each one is obtained.
          </p>
        </div>
      </div>
    </>
  );
}
