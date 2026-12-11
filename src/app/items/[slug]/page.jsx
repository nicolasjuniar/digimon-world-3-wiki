import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageHero from '@/components/PageHero';
import Markdown from '@/components/Markdown';
import Toc from '@/components/Toc';
import { items, findBySlug, getToc } from '@/lib/data';

export function generateStaticParams() {
  return items.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const entry = findBySlug(items, slug);
  if (!entry) return {};
  return { title: entry.title, description: `${entry.title} in Digimon World 3.` };
}

export default async function ItemPage({ params }) {
  const { slug } = await params;
  const index = items.findIndex((entry) => entry.slug === slug);
  if (index === -1) notFound();

  const entry = items[index];
  const next = items[index + 1];

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Items & Equipment', href: '/items/' },
          { label: entry.title },
        ]}
      />
      <PageHero
        eyebrow="Item database"
        title={entry.title}
        description={`Complete listing of ${entry.title.toLowerCase()} in Digimon World 3, including stats, effects and how to obtain them.`}
        backHref="/items/"
        backLabel="All item categories"
      />

      <div className="panel p-5 sm:p-7">
        <Toc items={getToc(entry.content)} />
        <Markdown content={entry.content} />
      </div>

      {next && (
        <Link href={`/items/${next.slug}/`} className="panel mt-6 flex items-center justify-end gap-3 p-4 text-right transition hover:border-accent/60">
          <span>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-muted">Next category</span>
            <span className="block text-sm font-semibold text-ink">{next.title}</span>
          </span>
          <ArrowRight size={17} className="text-accent" />
        </Link>
      )}
    </>
  );
}
