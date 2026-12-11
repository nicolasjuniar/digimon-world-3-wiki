import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageHero from '@/components/PageHero';
import Markdown from '@/components/Markdown';
import Toc from '@/components/Toc';
import { extras, findBySlug, getToc } from '@/lib/data';

export function generateStaticParams() {
  return extras.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const entry = findBySlug(extras, slug);
  if (!entry) return {};
  return { title: entry.title, description: `${entry.title} in Digimon World 3.` };
}

export default async function ExtraPage({ params }) {
  const { slug } = await params;
  const index = extras.findIndex((entry) => entry.slug === slug);
  if (index === -1) notFound();

  const entry = extras[index];
  const next = extras[index + 1];

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Extras & Side-Quests', href: '/extras/' },
          { label: entry.title },
        ]}
      />
      <PageHero
        eyebrow="Optional content"
        title={entry.title}
        description="Everything you need to know about this optional Digimon World 3 challenge."
        backHref="/extras/"
        backLabel="All extras"
      />

      <div className="panel p-5 sm:p-7">
        <Toc items={getToc(entry.content)} />
        <Markdown content={entry.content} />
      </div>

      {next && (
        <Link href={`/extras/${next.slug}/`} className="panel mt-6 flex items-center justify-end gap-3 p-4 text-right transition hover:border-accent/60">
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
