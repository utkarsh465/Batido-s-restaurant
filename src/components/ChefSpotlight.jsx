import { ArrowRight, Award, BookOpen, UtensilsCrossed } from 'lucide-react';
import { BRAND_ASSETS } from '../data/restaurantData.js';
import { ResilientImage } from './ResilientImage.jsx';

export function ChefSpotlight({ onReserveCounter }) {
  return (
    <section className="w-full py-20 px-5 sm:px-6 lg:px-12 bg-background">
      <div className="max-w-7xl mx-auto rounded-3xl bg-surface-container-lowest shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch border border-surface-container/70">
        <div className="lg:col-span-5 min-h-[380px] lg:min-h-[460px] relative bg-surface-container">
          <ResilientImage
            src={BRAND_ASSETS.chefPortrait}
            alt="Executive Head Chef Julien Blanc in white jacket"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-4 right-4 bg-inverse-surface/85 backdrop-blur-md p-4 rounded-xl text-surface-bright">
            <p className="text-lg font-semibold leading-tight">Chef Maharaj ji Halwai</p>
            <p className="text-xs sm:text-[13px] text-surface-dim mt-0.5">
              Executive Chef &amp; Culinary Co-Founder
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 p-8 sm:p-10 lg:p-14 flex flex-col justify-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-semibold w-fit">
            <UtensilsCrossed className="w-3.5 h-3.5 shrink-0" />
            <span>Master Gastronomer</span>
          </div>

          <h3 className="font-display text-3xl sm:text-4xl font-semibold text-on-surface leading-tight tracking-tight">
            &ldquo;Food is emotion plated with intention.&rdquo;
          </h3>

          <p className="text-[15px] text-on-surface-variant leading-relaxed">
            Trained across India&apos;s heritage royal kitchens and classic culinary ateliers,
            Chef Julien brings a refined multi-regional Indian dialogue to Patna, Bihar. Every
            gravy is slow-simmered for hours; every tandoori bread is hand-stretched fresh to order.
          </p>

          <div className="space-y-3 border-t border-surface-container pt-4">
            <div className="flex items-center gap-3">
              <Award className="w-5 h-5 text-primary shrink-0" />
              <span className="text-xs sm:text-[13px] text-on-surface font-medium">
                Bocuse d&apos;Or Finalist (2018) · James Beard Nominee
              </span>
            </div>
            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-primary shrink-0" />
              <span className="text-xs sm:text-[13px] text-on-surface font-medium">
                Author of &ldquo;The Elemental Table: Fire, Grain &amp; Brine&rdquo;
              </span>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={onReserveCounter}
              className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary-container font-bold group transition-colors"
            >
              <span>Reserve the Chef&apos;s Private Degustation Counter</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
