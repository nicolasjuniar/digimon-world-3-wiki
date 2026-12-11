import { List } from 'lucide-react';

export default function Toc({ items }) {
  if (!items?.length) return null;

  return (
    <aside className="panel mb-6 p-4 lg:sticky lg:top-20 lg:float-right lg:ml-6 lg:mb-4 lg:w-64">
      <p className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-gold">
        <List size={13} /> On this page
      </p>
      <nav className="space-y-1.5">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="block border-l-2 border-line pl-3 text-xs leading-snug text-muted transition hover:border-accent hover:text-accent"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
