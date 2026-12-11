import Link from 'next/link';
import { ArrowRight, BookOpen, CalendarDays, Gamepad2, Globe2, Layers3 } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageHero from '@/components/PageHero';
import Markdown from '@/components/Markdown';
import Toc from '@/components/Toc';
import { overview, getToc } from '@/lib/data';

export const metadata = {
  title: 'Game Overview',
  description: 'Release information, story, setting and gameplay fundamentals of Digimon World 3.',
};

const INFO = [
  { icon: Gamepad2, label: 'Platform', value: 'PlayStation (PS1)' },
  { icon: Globe2, label: 'Also known as', value: 'Digimon World 2003 (Europe)' },
  { icon: CalendarDays, label: 'Release', value: 'June 5, 2002 (NA) · July 4, 2002 (JP) · November 29, 2002 (EU)' },
  { icon: Layers3, label: 'Genre', value: 'Turn-based role-playing game' },
  { icon: BookOpen, label: 'Full title', value: 'Digimon World 3: The Door of A New Adventure' },
];

export default function OverviewPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Game Overview' }]} />
      <PageHero
        eyebrow="Game information"
        title="Digimon World 3"
        description="A traditional turn-based RPG in which you explore the Digital World, raise a partner Digimon and uncover the plot behind Digimon Online. This page collects the essential background before you dive into the guides."
        icon={BookOpen}
        image="/images/overview.webp"
      />

      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {INFO.map((item) => (
          <div key={item.label} className="panel flex items-start gap-3 p-4">
            <item.icon size={17} className="mt-0.5 shrink-0 text-gold" />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted">{item.label}</p>
              <p className="mt-1 text-sm font-semibold text-ink">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="panel p-5 sm:p-7">
        <Toc items={getToc(overview.content)} />
        <Markdown content={overview.content} />
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {[
          { href: '/walkthrough/', label: 'Full walkthrough', text: 'Follow the story from start to finish.' },
          { href: '/digivolutions/', label: 'Digivolution charts', text: 'Plan your partner’s path to Mega.' },
          { href: '/database/', label: 'Game database', text: 'Digimon, cards, locations and trivia.' },
        ].map((card) => (
          <Link key={card.href} href={card.href} className="group panel p-4 transition hover:border-accent/60">
            <p className="text-sm font-bold text-ink group-hover:text-gold">{card.label}</p>
            <p className="mt-1 text-xs text-muted">{card.text}</p>
            <ArrowRight size={14} className="mt-3 text-accent transition group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
    </>
  );
}
