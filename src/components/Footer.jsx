import Link from 'next/link';
import { ExternalLink, Heart } from 'lucide-react';

const COLUMNS = [
  {
    title: 'Explore',
    links: [
      ['/', 'Home'],
      ['/overview/', 'Game Overview'],
      ['/walkthrough/', 'Walkthrough'],
      ['/digivolutions/', 'Digivolutions'],
      ['/database/', 'Database'],
      ['/overview/', 'Game Overview'],
    ],
  },
  {
    title: 'Database',
    links: [
      ['/mechanics/', 'Game Mechanics'],
      ['/items/', 'Items & Equipment'],
      ['/extras/', 'Extras & Side-Quests'],
      ['/search/', 'Search'],
    ],
  },
  {
    title: 'Reference',
    links: [
      ['/sources/', 'Sources & Credits'],
      ['/about/', 'About This Wiki'],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-surface/60">
      <div className="mx-auto max-w-content px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.3fr_2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-gold/60 bg-surface2 font-display text-lg font-bold text-gold">
                D
              </span>
              <span className="font-display text-base font-bold text-ink">Digimon World 3 Wiki</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              A community-made reference for Digimon World 3, also released as Digimon World 2003 in
              Europe. Walkthroughs, mechanics, digivolution charts, item tables and more.
            </p>
            <p className="mt-5 inline-flex items-center gap-1.5 text-xs text-muted">
              Made with <Heart size={12} className="text-danger" /> for the Digimon community.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-gold">{col.title}</h3>
                <ul className="space-y-2">
                  {col.links.map(([href, label]) => (
                    <li key={href}>
                      <Link href={href} className="text-sm text-muted transition hover:text-ink">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>Digimon and all related marks are trademarks of Bandai Namco Entertainment.</p>
          <Link href="/sources/" className="inline-flex items-center gap-1 font-semibold text-accent hover:text-gold">
            Sources & credits <ExternalLink size={12} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
