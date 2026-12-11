import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageHero from '@/components/PageHero';
import Markdown from '@/components/Markdown';
import Toc from '@/components/Toc';
import { mechanics, findBySlug, getToc } from '@/lib/data';

export function generateStaticParams() {
  return mechanics.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const entry = findBySlug(mechanics, slug);
  if (!entry) return {};
  return { title: entry.title, description: `${entry.title} in Digimon World 3.` };
}

export default async function MechanicsPage({ params }) {
  const { slug } = await params;
  const index = mechanics.findIndex((entry) => entry.slug === slug);
  if (index === -1) notFound();

  const entry = mechanics[index];
  const next = mechanics[index + 1];

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Game Mechanics', href: '/mechanics/' },
          { label: entry.title },
        ]}
      />
      <PageHero
        eyebrow="Game mechanics"
        title={entry.title}
        description="A complete reference for this Digimon World 3 mechanic."
        backHref="/mechanics/"
        backLabel="All mechanics"
      />

      <div className="panel p-5 sm:p-7">
        <Toc items={getToc(entry.content)} />
        <Markdown content={entry.content} />
      </div>

      {next && (
        <Link href={`/mechanics/${next.slug}/`} className="panel mt-6 flex items-center justify-end gap-3 p-4 text-right transition hover:border-accent/60">
          <span>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-muted">Next guide</span>
            <span className="block text-sm font-semibold text-ink">{next.title}</span>
          </span>
          <ArrowRight size={17} className="text-accent" />
        </Link>
      )}
    </>
  );
}
