import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PageHero({
  eyebrow,
  title,
  description,
  icon: Icon,
  image,
  backHref,
  backLabel = 'Back',
  children,
}) {
  return (
    <section className="relative mb-8 overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="grid-pattern pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent opacity-10 blur-[90px]" />
      <div className="relative p-6 sm:p-8">
        {backHref && (
          <Link
            href={backHref}
            className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-muted transition hover:text-gold"
          >
            <ArrowLeft size={14} /> {backLabel}
          </Link>
        )}
        <div className="flex flex-wrap items-start gap-4">
          {Icon && (
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/50 bg-surface2 text-gold">
              <Icon size={22} />
            </span>
          )}
          <div className="min-w-0 flex-1">
            {eyebrow && (
              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-gold">{eyebrow}</p>
            )}
            <h1 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">{title}</h1>
            {description && <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">{description}</p>}
          </div>
          {image && (
            <img
              src={image}
              alt=""
              className="hidden h-28 w-40 shrink-0 rounded-lg border border-line object-cover shadow-lg sm:block"
            />
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
