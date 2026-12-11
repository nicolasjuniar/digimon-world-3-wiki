import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function SectionCard({
  href,
  title,
  description,
  icon: Icon,
  count,
  image,
  accent = 'var(--accent)',
}) {
  return (
    <Link
      href={href}
      className="group panel flex flex-col overflow-hidden transition duration-200 hover:-translate-y-1 hover:border-gold/60"
    >
      {image && (
        <img
          src={image}
          alt=""
          loading="lazy"
          className="h-32 w-full object-cover opacity-90 transition duration-300 group-hover:opacity-100"
        />
      )}
      <span className="flex flex-1 flex-col p-5">
        <span
          className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border"
          style={{ color: accent, borderColor: accent, backgroundColor: 'var(--surface-2)' }}
        >
          <Icon size={19} />
        </span>
        <span className="flex items-center gap-2">
          <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
          {count && <span className="chip !py-0.5 !text-[10px]">{count}</span>}
        </span>
        {description && <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{description}</p>}
        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-gold">
          Explore <ArrowRight size={13} className="transition group-hover:translate-x-1" />
        </span>
      </span>
    </Link>
  );
}
