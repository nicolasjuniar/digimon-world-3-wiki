'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search, X } from 'lucide-react';
import { searchAll } from '@/lib/data';

const CATEGORY_COLORS = {
  Walkthrough: 'var(--accent)',
  Mechanics: 'var(--gold)',
  Digivolutions: 'var(--success)',
  Items: 'var(--danger)',
  'Epic Weapons': 'var(--gold)',
  Extras: '#a97be8',
  Database: '#7aa8ff',
  Overview: '#e08a5b',
};

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const results = useMemo(() => searchAll(query), [query]);

  return (
    <>
      <div className="relative mb-6 overflow-hidden rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <div className="grid-pattern pointer-events-none absolute inset-0" />
        <div className="relative">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">Find anything</p>
          <h1 className="section-title mt-1 mb-5 text-2xl">Search the wiki</h1>
          <div className="relative">
            <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try “Suzaku Badge”, “WarGreymon”, “Eternally”…"
              className="w-full rounded-xl border border-line bg-surface2 py-3.5 pl-12 pr-11 text-sm text-ink outline-none transition placeholder:text-muted focus:border-accent"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted transition hover:text-danger"
              >
                <X size={17} />
              </button>
            )}
          </div>
          <p className="mt-3 text-xs text-muted">
            {query ? `${results.length} page${results.length === 1 ? '' : 's'} matching “${query}”` : 'Search across walkthroughs, guides, item tables and databases.'}
          </p>
        </div>
      </div>

      {results.length > 0 ? (
        <div className="space-y-3">
          {results.map((result) => (
            <Link key={result.href} href={result.href} className="group panel block p-5 transition hover:border-accent/60">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="chip !py-0.5 !text-[10px]"
                  style={{ color: CATEGORY_COLORS[result.category], borderColor: CATEGORY_COLORS[result.category] }}
                >
                  {result.category}
                </span>
                <h2 className="text-sm font-bold text-ink transition group-hover:text-gold">{result.title}</h2>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">{result.snippet}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-accent">
                Open page <ArrowRight size={12} className="transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="panel p-10 text-center">
          <Search size={28} className="mx-auto mb-3 text-muted" />
          <p className="text-sm font-semibold text-ink">{query ? 'No results found' : 'Start typing to search'}</p>
          <p className="mt-1 text-xs text-muted">
            {query ? 'Try a different keyword or check the spelling.' : 'Every page in this wiki is included.'}
          </p>
        </div>
      )}
    </>
  );
}
