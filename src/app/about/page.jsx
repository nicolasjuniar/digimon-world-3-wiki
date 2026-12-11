import Link from 'next/link';
import { ArrowRight, BookOpen, Compass, Layers3, Search } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageHero from '@/components/PageHero';

export const metadata = {
  title: 'About This Wiki',
  description: 'What the Digimon World 3 Wiki contains and how it is organized.',
};

const FEATURES = [
  {
    icon: Compass,
    title: 'Walkthrough',
    text: '25 step-by-step parts covering the story from the MAGAMI Online Center to the final battle with Galacticmon.',
    href: '/walkthrough/',
  },
  {
    icon: Layers3,
    title: 'Mechanics',
    text: 'Attribute explanations, gym challenges and the mandatory bosses that gate progression.',
    href: '/mechanics/',
  },
  {
    icon: BookOpen,
    title: 'Digivolutions',
    text: 'A dedicated tree for each of the seven starters, with requirements for every form.',
    href: '/digivolutions/',
  },
  {
    icon: Search,
    title: 'Databases',
    text: 'Item tables, epic weapon quests, Digimon rosters, cards, locations and trivia.',
    href: '/database/',
  },
];

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'About' }]} />
      <PageHero
        eyebrow="About this project"
        title="About the Wiki"
        description="A thorough, freely browsable reference for Digimon World 3 — the PlayStation RPG released in 2002 and known in Europe as Digimon World 2003."
        icon={BookOpen}
      />

      <div className="panel p-5 sm:p-7">
        <div className="prose-wiki">
          <p>
            This wiki brings together the material you need to play Digimon World 3 from beginning to end:
            a complete narrative walkthrough, battle-system reference, digivolution charts, item and equipment
            tables, epic weapon guides, and the optional postgame content that is easy to miss on a first
            playthrough.
          </p>
          <p>
            Every guide is organized into short pages with an “On this page” index, so you can follow the story
            in order or jump straight to the one fact you need. The search tool indexes every page in the wiki.
          </p>
        </div>
      </div>

      <h2 className="section-title mt-10 mb-4">What&apos;s inside</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {FEATURES.map((feature) => (
          <Link key={feature.title} href={feature.href} className="group panel p-5 transition hover:border-accent/60">
            <feature.icon size={19} className="text-gold" />
            <h3 className="mt-3 font-display text-lg font-bold text-ink group-hover:text-gold">{feature.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{feature.text}</p>
            <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-accent">
              Browse <ArrowRight size={12} className="transition group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>

      <h2 className="section-title mt-10 mb-4">A note on names</h2>
      <div className="panel p-5 sm:p-6">
        <p className="text-sm leading-relaxed text-muted">
          The game is titled <strong className="text-ink">Digimon World 3</strong> in North America and Japan and{' '}
          <strong className="text-ink">Digimon World 2003</strong> in Europe. This wiki uses the North American
          title throughout. Character and attack names follow the English localization, with the occasional
          Japanese name noted where it helps identify a Digimon.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Digimon and all related marks are trademarks of Bandai Namco Entertainment. This is an unofficial,
          fan-made reference created for players, not an official strategy guide.
        </p>
        <Link href="/sources/" className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:text-gold">
          See sources & credits <ArrowRight size={13} />
        </Link>
      </div>
    </>
  );
}
