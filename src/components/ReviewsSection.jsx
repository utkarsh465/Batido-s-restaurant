import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/restaurantData.js';

const AVATAR_TONES = {
  primary: 'bg-primary-fixed text-primary',
  secondary: 'bg-secondary-fixed text-secondary',
  tertiary: 'bg-tertiary-fixed text-tertiary',
};

export function ReviewsSection() {
  return (
    <section
      id="reviews-section"
      className="w-full py-20 px-5 sm:px-6 lg:px-12 bg-surface-container-low scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Aggregate Rating Banner */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 rounded-2xl bg-surface-container-lowest shadow-sm border border-surface-container/60">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary font-bold text-2xl tabular-nums shrink-0">
              4.9
            </div>
            <div>
              <div className="flex items-center gap-1 text-secondary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-base sm:text-lg font-semibold text-on-surface mt-0.5 tabular-nums">
                Rated 4.9/5 by 1,450+ Diners
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-on-surface-variant text-xs sm:text-[13px] font-medium">
            <span>Google Verified Reviews</span>
            <span aria-hidden="true">·</span>
            <span>OpenTable Diners&apos; Choice 2025</span>
          </div>
        </div>

        {/* Testimonial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="p-6 rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col justify-between gap-5 border border-surface-container/60"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-0.5 text-secondary text-sm" aria-label="5 out of 5 stars">
                  ★★★★★
                </div>
                <p className="text-[15px] text-on-surface italic leading-relaxed">
                  {item.quote}
                </p>
              </div>
              <div className="flex items-center gap-3 pt-3 border-t border-surface-container">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${AVATAR_TONES[item.tone]}`}
                >
                  {item.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-on-surface">{item.name}</p>
                  <p className="text-xs text-on-surface-variant">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
