import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="panel mx-auto max-w-xl p-10 text-center">
      <p className="font-display text-6xl font-bold text-gold">404</p>
      <h1 className="section-title mt-3">Page not found</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        That page isn&apos;t part of this wiki. Try the search tool or head back to the walkthrough index.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          Home <ArrowRight size={15} />
        </Link>
        <Link href="/search/" className="btn">
          <Search size={15} /> Search the wiki
        </Link>
      </div>
    </div>
  );
}
