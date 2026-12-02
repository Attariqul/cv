'use client';

import { Printer } from 'lucide-react';

export function PrintCvButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex min-h-[44px] items-center gap-2 rounded-full border border-subtle bg-surface px-5 text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:border-accent/60 hover:text-accent"
    >
      Download / Print CV
      <Printer className="h-4 w-4 text-accent" aria-hidden="true" />
    </button>
  );
}
