import { Calendar, Sparkles, Star, UtensilsCrossed } from 'lucide-react';
import { BRAND_ASSETS } from '../data/restaurantData.js';
import { ResilientImage } from './ResilientImage.jsx';

export function HeroSection({
  onExploreMenu,
  onBookTable,
  onInspectSignature,
}) {
  return (
    <section
      id="hero-section"
      className="relative w-full pt-20 pb-24 md:pt-28 md:pb-32 px-5 sm:px-6 lg:px-12 bg-inverse-surface overflow-hidden min-h-[620px] flex items-center"
    >
      {/* Full-bleed Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <ResilientImage
          src={BRAND_ASSETS.heroBg}
          alt="Lavish dining table at Batido's loaded with herb-crusted rack of lamb, artisan Neapolitan pizza and wine"
          className="w-full h-full object-cover object-center scale-105"
          loading="eager"
        />
        <div className="absolute inset-0 bg-inverse-surface/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/85 via-inverse-surface/20 to-transparent" />
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-secondary-fixed/20 blur-3xl pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-lowest/12 backdrop-blur-md text-xs font-semibold shadow-sm border border-white/15">
            <Sparkles className="w-3.5 h-3.5 text-primary-fixed shrink-0" />
            <span className="text-surface-bright tracking-wide">
              Fresh Ingredients · Unforgettable Flavours
            </span>
          </div>

          <h1
            className="font-display text-4xl sm:text-5xl md:text-[62px] font-semibold text-white leading-[1.08] tracking-tight"
            style={{ textShadow: 'rgba(0, 0, 0, 0.7) 0px 2px 14px' }}
          >
            Good Foods.
            <br />
            <span className="italic font-normal text-primary-fixed">Great Moments.</span>
          </h1>

          <p
            className="text-base sm:text-lg text-surface-variant max-w-2xl leading-relaxed"
            style={{ textShadow: 'rgba(0, 0, 0, 0.75) 0px 2px 10px' }}
          >
            An elevated dining experience where exceptional ingredients, artistic presentation,
            and unforgettable flavours come together.
          </p>

          {/* CTA Cluster */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onExploreMenu}
              className="inline-flex items-center gap-2 bg-primary text-on-primary text-sm font-semibold px-7 py-3.5 rounded-full hover:bg-primary-container transition-all shadow-md group whitespace-nowrap shrink-0"
            >
              <span>Explore Menu</span>
              <UtensilsCrossed className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </button>
            <button
              type="button"
              onClick={onBookTable}
              className="inline-flex items-center gap-2 bg-surface-container-lowest/15 backdrop-blur-md text-white border border-white/25 text-sm font-semibold px-7 py-3.5 rounded-full hover:bg-surface-container-lowest/25 transition-all shadow-sm whitespace-nowrap shrink-0"
            >
              <span>Book a Table</span>
              <Calendar className="w-4 h-4" />
            </button>
          </div>

          {/* Social Proof Bar */}
          <div className="pt-4 grid grid-cols-3 gap-4 sm:gap-6 border-t border-white/15 max-w-lg backdrop-blur-md bg-[#1c1b1b]/45 px-5 py-4 rounded-2xl">
            <div>
              <div className="flex items-center gap-1.5 text-secondary-fixed text-base sm:text-lg font-semibold tabular-nums">
                <Star className="w-4 h-4 fill-secondary-fixed text-secondary-fixed shrink-0" />
                <span>4.9 / 5.0</span>
              </div>
              <p className="text-xs sm:text-[13px] text-surface-dim mt-0.5">1,450+ Diner Reviews</p>
            </div>
            <div>
              <p className="text-base sm:text-lg font-semibold text-white tabular-nums">100%</p>
              <p className="text-xs sm:text-[13px] text-surface-dim mt-0.5">Farm-to-Fork Direct</p>
            </div>
            <div>
              <p className="text-base sm:text-lg font-semibold text-white">Wood-Fired</p>
              <p className="text-xs sm:text-[13px] text-surface-dim mt-0.5">Olive &amp; Oak Ember</p>
            </div>
          </div>
        </div>

        {/* Right Featured Floating Card */}
        <div className="lg:col-span-4 flex flex-col gap-4 lg:items-end justify-center">
          <button
            type="button"
            onClick={onInspectSignature}
            className="text-left bg-surface-container-lowest/15 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-xl max-w-sm text-surface-bright space-y-2.5 hover:bg-surface-container-lowest/22 transition-colors group"
          >
            <span className="text-[11px] uppercase tracking-wider font-bold text-secondary-fixed block">
              Chef&apos;s Signature Selection
            </span>
            <p className="text-lg font-semibold text-white leading-snug group-hover:text-primary-fixed transition-colors">
              Old Delhi Butter Chicken &amp; Smoky Paneer Tikka
            </p>
            <p className="text-xs sm:text-[13px] text-surface-dim leading-relaxed">
              Slow-simmered Indian curries, clay-tandoor kebabs, and fragrant matka dum biryani.
            </p>
          </button>
        </div>
      </div>
    </section>
  );
}
