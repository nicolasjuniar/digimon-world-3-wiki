'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';

const NAV = [
  { href: '/walkthrough/', label: 'Walkthrough' },
  { href: '/mechanics/', label: 'Mechanics' },
  { href: '/digivolutions/', label: 'Digivolutions' },
  { href: '/items/', label: 'Items' },
  { href: '/database/', label: 'Database' },
  { href: '/extras/', label: 'Extras' },
  { href: '/overview/', label: 'Overview' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href) => pathname === href || (href !== '/' && pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-[color:var(--bg)]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-content items-center gap-3 px-4 sm:px-6">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-gold/60 bg-gradient-to-br from-[#173b4a] to-[#3a2a12] font-display text-lg font-bold text-gold shadow-lg transition group-hover:scale-105">
            D
          </span>
          <span className="hidden font-display text-base font-bold leading-tight text-ink sm:block">
            Digimon World 3
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">Wiki</span>
          </span>
        </Link>

        <nav className="ml-4 hidden flex-1 items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-2.5 py-1.5 text-[13px] font-semibold transition ${
                isActive(item.href)
                  ? 'bg-surface2 text-gold'
                  : 'text-muted hover:bg-surface2 hover:text-ink'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link href="/search/" className="btn h-9 !px-2.5" aria-label="Search the wiki" title="Search">
            <Search size={17} />
            <span className="hidden text-xs sm:inline">Search</span>
          </Link>
          <ThemeToggle />
          <button
            type="button"
            className="btn h-9 !px-2.5 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-surface px-4 py-3 lg:hidden">
          <div className="mx-auto grid max-w-content grid-cols-2 gap-2 sm:grid-cols-3">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg border px-3 py-2 text-sm font-semibold transition ${
                  isActive(item.href)
                    ? 'border-gold/60 bg-surface2 text-gold'
                    : 'border-line text-muted hover:text-ink'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
