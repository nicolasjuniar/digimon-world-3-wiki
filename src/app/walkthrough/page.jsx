import Link from 'next/link';
import { ArrowRight, ScrollText } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';
import { walkthrough } from '@/lib/data';

export const metadata = {
  title: 'Walkthrough',
  description: 'The complete Digimon World 3 walkthrough, from getting started to defeating Galacticmon.',
};

export default function WalkthroughIndex() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Walkthrough' }]} />
      <PageHero
        eyebrow="Main guide"
        title="Digimon World 3 Walkthrough"
        description={`A complete ${walkthrough.length}-part walkthrough covering the story, dungeons, badges, DigiEggs, epic weapons and the final battle. Every part includes a quick guide and detailed directions.`}
        icon={ScrollText}
        image="/images/walkthrough.webp"
      />

      <div className="panel overflow-hidden">
        <div className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-line bg-surface2 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.15em] text-muted sm:grid-cols-[3.5rem_1fr_2rem] sm:px-5">
          <span>Part</span>
          <span>Objective</span>
          <span className="hidden sm:block" />
        </div>
        <ul>
          {walkthrough.map((part) => (
            <li key={part.slug} className="border-b border-line last:border-0">
              <Link
                href={`/walkthrough/${part.slug}/`}
                className="group grid grid-cols-[3.5rem_1fr] items-center gap-4 px-4 py-3.5 transition hover:bg-surface2 sm:grid-cols-[3.5rem_1fr_2rem] sm:px-5"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface2 font-display text-sm font-bold text-gold">
                  {String(part.number).padStart(2, '0')}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink transition group-hover:text-gold">{part.subtitle}</span>
                  <span className="block truncate text-[11px] text-muted">{part.title}</span>
                </span>
                <ArrowRight size={15} className="hidden text-muted transition group-hover:translate-x-1 group-hover:text-accent sm:block" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
