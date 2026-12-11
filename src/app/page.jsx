import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Crosshair,
  Database,
  Dna,
  Layers3,
  Package,
  ScrollText,
  Search,
  Shield,
  Sparkles,
  Swords,
  Trophy,
} from 'lucide-react';
import SectionCard from '@/components/SectionCard';
import { SECTIONS, walkthrough, mechanics, digivolutions, items, extras, database, epicWeapons } from '@/lib/data';

const SECTION_IMAGES = {
  '/walkthrough/': '/images/walkthrough.webp',
  '/mechanics/': '/images/mechanics.webp',
  '/digivolutions/': '/images/digivolutions.webp',
  '/items/': '/images/items.webp',
  '/database/': '/images/database.webp',
  '/extras/': '/images/extras.webp',
  '/overview/': '/images/overview.webp',
};

const STARTERS = [
  { name: 'Agumon', role: 'Mixed attacker', color: 'var(--danger)' },
  { name: 'Guilmon', role: 'Mixed attacker', color: 'var(--gold)' },
  { name: 'Kotemon', role: 'Physical attacker', color: 'var(--accent)' },
  { name: 'Kumamon', role: 'Physical attacker', color: '#a97be8' },
  { name: 'Monmon', role: 'All-rounder', color: 'var(--success)' },
  { name: 'Patamon', role: 'Support', color: '#e0a93b' },
  { name: 'Renamon', role: 'Magic attacker', color: '#7aa8ff' },
];

export default function HomePage() {
  const totalPages =
    walkthrough.length + mechanics.length + digivolutions.length + items.length + extras.length;

  return (
    <div className="space-y-16">
      {/* Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-line bg-surface">
        <img
          src="/images/banner.webp"
          alt="Digimon World 3 key art"
          className="h-36 w-full object-cover object-center sm:h-52"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color:var(--bg)] via-transparent to-transparent" />
      </section>

      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-line bg-surface">
        <div className="grid-pattern pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent opacity-20 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-gold opacity-10 blur-[120px]" />

        <div className="relative grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:p-14">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-surface2 px-3 py-1.5 text-[11px] font-semibold text-gold">
              <Sparkles size={13} /> The complete game reference
            </div>
            <h1 className="font-display text-4xl font-bold leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
              Everything about <span className="gradient-text">Digimon World 3</span>, in one wiki.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Also released in Europe as <strong className="text-ink">Digimon World 2003</strong>. Explore the full
              walkthrough, every digivolution tree, all item tables, boss strategies and postgame secrets —
              organized and easy to browse.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/walkthrough/" className="btn btn-primary !px-5 !py-3">
                Start the walkthrough <ArrowRight size={16} />
              </Link>
              <Link href="/digivolutions/" className="btn !px-5 !py-3">
                <Dna size={16} /> Digivolution charts
              </Link>
              <Link href="/search/" className="btn !px-5 !py-3">
                <Search size={16} /> Search
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-8 gap-y-4">
              {[
                [`${walkthrough.length}`, 'Walkthrough parts'],
                [`${digivolutions.length}`, 'Digivolution trees'],
                [`${totalPages}`, 'Guide pages'],
                [`${database.length + epicWeapons.length}`, 'Database pages'],
              ].map(([value, label]) => (
                <div key={label}>
                  <p className="font-display text-2xl font-bold text-gold">{value}</p>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-muted">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Starter emblem grid */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-0 rotate-2 rounded-3xl border border-gold/40 bg-gradient-to-br from-[#173b4a] to-[#3a2a12]" />
            <div className="relative rounded-3xl border border-line bg-surface2 p-5 shadow-2xl">
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-gold">The seven starters</p>
              <div className="grid grid-cols-2 gap-2.5">
                {STARTERS.map((starter) => (
                  <Link
                    key={starter.name}
                    href={`/digivolutions/${starter.name.toLowerCase()}/`}
                    className="group flex items-center gap-2.5 rounded-xl border border-line bg-surface px-3 py-2.5 transition hover:-translate-y-0.5 hover:border-gold/60"
                  >
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-display text-sm font-bold"
                      style={{ color: starter.color, backgroundColor: 'var(--surface-2)', border: `1px solid ${starter.color}` }}
                    >
                      {starter.name[0]}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-xs font-bold text-ink">{starter.name}</span>
                      <span className="block truncate text-[10px] text-muted">{starter.role}</span>
                    </span>
                  </Link>
                ))}
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-muted">
                Pick one of three packs — each starter has its own digivolution tree, but all seven can reach
                the same 44 forms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sections */}
      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">Browse the wiki</p>
            <h2 className="section-title mt-1">Pick a section</h2>
          </div>
          <Link href="/about/" className="hidden items-center gap-1 text-xs font-semibold text-accent hover:text-gold sm:inline-flex">
            About this wiki <ArrowRight size={13} />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((section) => (
            <SectionCard
              key={section.href}
              href={section.href}
              title={section.label}
              description={section.description}
              count={section.count}
              accent={section.color}
              image={SECTION_IMAGES[section.href]}
              icon={
                {
                  '/walkthrough/': ScrollText,
                  '/mechanics/': Layers3,
                  '/digivolutions/': Dna,
                  '/items/': Package,
                  '/database/': Database,
                  '/extras/': Trophy,
                  '/overview/': BookOpen,
                }[section.href]
              }
            />
          ))}
        </div>
      </section>

      {/* Featured walkthrough */}
      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">Step by step</p>
            <h2 className="section-title mt-1">Walkthrough highlights</h2>
          </div>
          <Link href="/walkthrough/" className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-gold">
            All {walkthrough.length} parts <ArrowRight size={13} />
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {walkthrough.slice(0, 6).map((part) => (
            <Link
              key={part.slug}
              href={`/walkthrough/${part.slug}/`}
              className="group panel flex items-center gap-4 p-4 transition hover:-translate-y-0.5 hover:border-accent/60"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-surface2 font-display text-lg font-bold text-gold">
                {String(part.number).padStart(2, '0')}
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold text-accent">Part {part.number}</span>
                <span className="block truncate text-sm font-bold text-ink group-hover:text-gold">{part.subtitle}</span>
              </span>
              <ArrowRight size={15} className="ml-auto shrink-0 text-muted transition group-hover:translate-x-1 group-hover:text-gold" />
            </Link>
          ))}
        </div>
      </section>

      {/* Quick reference */}
      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            icon: Crosshair,
            title: 'Battle system',
            text: 'Learn how Strength, Spirit, Speed and the seven elemental resistances shape every fight.',
            href: '/mechanics/attributes/',
            cta: 'Attributes guide',
          },
          {
            icon: Shield,
            title: 'Gyms & bosses',
            text: 'Challenge every gym leader and prepare for the main story bosses with the right team.',
            href: '/mechanics/gyms/',
            cta: 'Gyms & bosses',
          },
          {
            icon: Swords,
            title: 'Epic weapons',
            text: 'Track down the legendary equipment and the side quests hidden throughout the four sectors.',
            href: '/items/epic-weapons/',
            cta: 'Epic weapons',
          },
        ].map((card) => (
          <Link key={card.title} href={card.href} className="group panel p-5 transition hover:-translate-y-1 hover:border-gold/60">
            <card.icon size={20} className="text-gold" />
            <h3 className="mt-3 font-display text-lg font-bold text-ink">{card.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{card.text}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-accent group-hover:text-gold">
              {card.cta} <ArrowRight size={13} />
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}
