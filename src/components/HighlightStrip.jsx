import { Flame, Leaf, ShieldCheck, Wine } from 'lucide-react';

const HIGHLIGHTS = [
  { icon: Flame, label: 'Artisanal Hearth Grilling' },
  { icon: Leaf, label: 'Organic Certified Produce' },
  { icon: Wine, label: 'Sommelier Curated Cellar' },
  { icon: ShieldCheck, label: 'Sustainable Seafood Alliance' },
];

export function HighlightStrip() {
  return (
    <section className="w-full bg-surface-container-low py-6 px-5 sm:px-6 lg:px-12 border-b border-surface-container">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 sm:gap-6 text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
        {HIGHLIGHTS.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-2 whitespace-nowrap">
            <Icon className="w-4 h-4 text-primary shrink-0" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
