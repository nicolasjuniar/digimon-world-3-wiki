import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageHero from '@/components/PageHero';
import Markdown from '@/components/Markdown';
import Toc from '@/components/Toc';
import { walkthrough, findBySlug, getToc } from '@/lib/data';

export function generateStaticParams() {
  return walkthrough.map((part) => ({ slug: part.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const part = findBySlug(walkthrough, slug);
  if (!part) return {};
  return {
    title: `Part ${part.number}: ${part.subtitle}`,
    description: `Digimon World 3 walkthrough part ${part.number}: ${part.subtitle}.`,
  };
}

export default async function WalkthroughPage({ params }) {
  const { slug } = await params;
  const index = walkthrough.findIndex((entry) => entry.slug === slug);
  if (index === -1) notFound();

  const part = walkthrough[index];
  const prev = walkthrough[index - 1];
  const next = walkthrough[index + 1];

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Walkthrough', href: '/walkthrough/' },
          { label: `Part ${part.number}` },
        ]}
      />
      <PageHero
        eyebrow={`Walkthrough · Part ${String(part.number).padStart(2, '0')}`}
        title={part.subtitle}
        description={part.title}
        backHref="/walkthrough/"
        backLabel="All walkthrough parts"
      />

      <div className="panel p-5 sm:p-7">
        <Toc items={getToc(part.content)} />
        <Markdown content={part.content} />
      </div>

      <nav className="mt-6 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link href={`/walkthrough/${prev.slug}/`} className="panel group flex items-center gap-3 p-4 transition hover:border-accent/60">
            <ArrowLeft size={18} className="text-accent transition group-hover:-translate-x-1" />
            <span>
              <span className="block text-[10px] font-bold uppercase tracking-widest text-muted">Previous · Part {prev.number}</span>
              <span className="block text-sm font-semibold text-ink">{prev.subtitle}</span>
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/walkthrough/${next.slug}/`} className="panel group flex items-center justify-end gap-3 p-4 text-right transition hover:border-accent/60">
            <span>
              <span className="block text-[10px] font-bold uppercase tracking-widest text-muted">Next · Part {next.number}</span>
              <span className="block text-sm font-semibold text-ink">{next.subtitle}</span>
            </span>
            <ArrowRight size={18} className="text-accent transition group-hover:translate-x-1" />
          </Link>
        )}
      </nav>
    </>
  );
}
