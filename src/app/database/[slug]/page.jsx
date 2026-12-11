import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageHero from '@/components/PageHero';
import Markdown from '@/components/Markdown';
import Toc from '@/components/Toc';
import { database, findBySlug, getToc } from '@/lib/data';

export function generateStaticParams() {
  return database.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const entry = findBySlug(database, slug);
  if (!entry) return {};
  return { title: entry.title, description: `${entry.title} reference for Digimon World 3.` };
}

export default async function DatabasePage({ params }) {
  const { slug } = await params;
  const index = database.findIndex((entry) => entry.slug === slug);
  if (index === -1) notFound();

  const entry = database[index];
  const next = database[index + 1];

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Database', href: '/database/' },
          { label: entry.title },
        ]}
      />
      <PageHero
        eyebrow="Game database"
        title={entry.title}
        description="Complete reference data compiled from Digimon World 3 and its official reference material."
        backHref="/database/"
        backLabel="All database pages"
      />

      <div className="panel p-5 sm:p-7">
        <Toc items={getToc(entry.content)} />
        <Markdown content={entry.content} />
      </div>

      {next && (
        <Link href={`/database/${next.slug}/`} className="panel mt-6 flex items-center justify-end gap-3 p-4 text-right transition hover:border-accent/60">
          <span>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-muted">Next page</span>
            <span className="block text-sm font-semibold text-ink">{next.title}</span>
          </span>
          <ArrowRight size={17} className="text-accent" />
        </Link>
      )}
    </>
  );
}
