import { Flame, Music, Wine } from 'lucide-react';
import { EXPERIENCES } from '../data/restaurantData.js';

const ICON_MAP = {
  wine: Wine,
  pizza: Flame,
  music: Music,
};

const ICON_BG_MAP = {
  primary: 'bg-primary-fixed text-primary',
  secondary: 'bg-secondary-fixed text-secondary',
  tertiary: 'bg-tertiary-fixed text-tertiary',
};

export function ExperiencesSection({ onSelectExperience }) {
  return (
    <section
      id="offers-section"
      className="w-full py-20 px-5 sm:px-6 lg:px-12 bg-surface-container-low scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-[11px] text-primary uppercase tracking-[0.18em] font-bold">
            Special Offers
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-on-surface tracking-tight">
            Deals &amp; Weekend Specials
          </h2>
          <p className="text-[15px] text-on-surface-variant leading-relaxed">
            Enjoy great discounts, family dinner combos, and fun weekend food events at Batido&apos;s.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {EXPERIENCES.map((exp, index) => {
            const Icon = ICON_MAP[exp.icon];
            const isPrimaryCta = index === 0;
            return (
              <article
                key={exp.id}
                className="p-7 sm:p-8 rounded-2xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-6 border border-surface-container/60"
              >
                <div className="space-y-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${ICON_BG_MAP[exp.tone]}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="text-xs font-semibold text-on-surface-variant tracking-wide">
                    {exp.schedule}
                  </p>
                  <h3 className="font-display text-2xl font-medium text-on-surface leading-snug">
                    {exp.title}
                  </h3>
                  <p className="text-[13px] text-on-surface-variant leading-relaxed">
                    {exp.description}
                  </p>
                </div>

                <div className="border-t border-surface-container pt-4 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold text-on-surface-variant">
                      {exp.priceSubLabel}
                    </span>
                    <p
                      className={`text-base sm:text-lg font-bold tabular-nums ${
                        exp.tone === 'secondary' ? 'text-secondary' : 'text-primary'
                      }`}
                    >
                      {exp.priceLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectExperience(exp)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ease-out whitespace-nowrap shrink-0 hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-md active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                      isPrimaryCta
                        ? 'bg-primary text-on-primary hover:bg-primary-container hover:shadow-primary/25'
                        : 'bg-surface-container text-on-surface hover:bg-primary hover:text-on-primary hover:shadow-primary/25'
                    }`}
                  >
                    {exp.ctaLabel}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
