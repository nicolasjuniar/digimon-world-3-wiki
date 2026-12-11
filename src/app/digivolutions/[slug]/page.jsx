import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Dna } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageHero from '@/components/PageHero';
import Markdown from '@/components/Markdown';
import Toc from '@/components/Toc';
import { digivolutions, findBySlug, getToc } from '@/lib/data';

export function generateStaticParams() {
  return digivolutions.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const entry = findBySlug(digivolutions, slug);
  if (!entry) return {};
  return { title: entry.title, description: `The ${entry.title} tree in Digimon World 3.` };
}

export default async function DigivolutionPage({ params }) {
  const { slug } = await params;
  const index = digivolutions.findIndex((entry) => entry.slug === slug);
  if (index === -1) notFound();

  const entry = digivolutions[index];
  const next = digivolutions[index + 1];

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Digivolutions', href: '/digivolutions/' },
          { label: entry.title },
        ]}
      />
      <PageHero
        eyebrow="Digivolution tree"
        title={entry.title}
        description="Every form in this starter's digivolution line, with the requirements to unlock each one."
        icon={Dna}
        backHref="/digivolutions/"
        backLabel="All digivolution charts"
      />

      <div className="panel p-5 sm:p-7">
        <Toc items={getToc(entry.content)} />
        <Markdown content={entry.content} />
      </div>

      {next && (
        <Link href={`/digivolutions/${next.slug}/`} className="panel mt-6 flex items-center justify-end gap-3 p-4 text-right transition hover:border-accent/60">
          <span>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-muted">Next tree</span>
            <span className="block text-sm font-semibold text-ink">{next.title}</span>
          </span>
          <ArrowRight size={17} className="text-accent" />
        </Link>
      )}
    </>
  );
}
