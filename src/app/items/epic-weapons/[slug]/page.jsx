import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Swords } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageHero from '@/components/PageHero';
import Markdown from '@/components/Markdown';
import Toc from '@/components/Toc';
import { epicWeapons, findBySlug, getToc } from '@/lib/data';

export function generateStaticParams() {
  return epicWeapons.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const entry = findBySlug(epicWeapons, slug);
  if (!entry) return {};
  return { title: entry.title, description: `How to obtain and upgrade ${entry.title} in Digimon World 3.` };
}

export default async function EpicWeaponPage({ params }) {
  const { slug } = await params;
  const index = epicWeapons.findIndex((entry) => entry.slug === slug);
  if (index === -1) notFound();

  const entry = epicWeapons[index];
  const next = epicWeapons[index + 1];

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Items & Equipment', href: '/items/' },
          { label: 'Epic Weapons', href: '/items/epic-weapons/' },
          { label: entry.title },
        ]}
      />
      <PageHero
        eyebrow="Epic weapon"
        title={entry.title}
        description="The full quest line to forge and upgrade this legendary weapon, stage by stage."
        icon={Swords}
        backHref="/items/epic-weapons/"
        backLabel="All epic weapons"
      />

      <div className="panel p-5 sm:p-7">
        <Toc items={getToc(entry.content)} />
        <Markdown content={entry.content} />
      </div>

      {next && (
        <Link href={`/items/epic-weapons/${next.slug}/`} className="panel mt-6 flex items-center justify-end gap-3 p-4 text-right transition hover:border-accent/60">
          <span>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-muted">Next weapon</span>
            <span className="block text-sm font-semibold text-ink">{next.title}</span>
          </span>
          <ArrowRight size={17} className="text-accent" />
        </Link>
      )}
    </>
  );
}
