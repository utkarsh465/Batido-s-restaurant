import { Leaf, Recycle } from 'lucide-react';
import { BRAND_ASSETS, PHILOSOPHY_STATS } from '../data/restaurantData.js';
import { ResilientImage } from './ResilientImage.jsx';

export function PhilosophySection() {
  return (
    <section
      id="about-section"
      className="w-full py-20 lg:py-24 px-5 sm:px-6 lg:px-12 bg-surface-container-low scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <span className="text-[11px] text-primary uppercase tracking-[0.18em] font-bold">
            Atelier Manifesto
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-on-surface leading-tight tracking-tight">
            The Marriage of Heritage Fire &amp; Modern Gastronomy
          </h2>
          <p className="text-[15px] text-on-surface-variant leading-relaxed">
            At Batido&apos;s, we believe dining is not merely sustenance—it is theater, sensory
            reconnection, and a tribute to genuine regional craft. We partner with over 30 family
            farms across Bihar, Punjab and coastal India to source heirloom spices, fresh A2
            dairy, and crisp seasonal produce.
          </p>
          <p className="text-[15px] text-on-surface-variant leading-relaxed">
            Every naan dough is slow-fermented for 48 hours and hand-stretched onto blazing
            clay tandoor walls over seasoned hardwood embers to lock in moisture and impart
            signature smoky char.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
            {PHILOSOPHY_STATS.map((stat) => (
              <div
                key={stat.label}
                className="p-4 rounded-xl bg-surface-container-lowest shadow-sm border border-surface-container/60"
              >
                <p className="font-display text-2xl font-semibold text-primary tabular-nums">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-[13px] text-on-surface-variant mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden aspect-[4/5] bg-surface-container shadow-md">
                <ResilientImage
                  src={BRAND_ASSETS.farmCrate}
                  alt="Rustic organic farm vegetables harvest crate with purple carrots, heirloom tomatoes, and wild herbs"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 rounded-2xl bg-surface-container-lowest shadow-sm space-y-1.5 border border-surface-container/60">
                <Recycle className="w-5 h-5 text-primary" />
                <p className="text-base font-semibold text-on-surface">Fire &amp; Stone</p>
                <p className="text-[13px] text-on-surface-variant leading-relaxed">
                  Live ember grilling without gas shortcuts.
                </p>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="p-5 rounded-2xl bg-primary text-on-primary shadow-sm space-y-1.5">
                <Leaf className="w-5 h-5" />
                <p className="text-base font-semibold">Zero-Waste Prep</p>
                <p className="text-[13px] opacity-90 leading-relaxed">
                  Whole-animal culinary butchery &amp; compost loops.
                </p>
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[4/5] bg-surface-container shadow-md">
                <ResilientImage
                  src={BRAND_ASSETS.openHearth}
                  alt="Chefs tending high flames over open stone hearth grill inside an open-concept luxury restaurant kitchen"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
