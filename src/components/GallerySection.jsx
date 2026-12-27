import { useEffect, useState } from 'react';
import { Camera, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/restaurantData.js';
import { ResilientImage } from './ResilientImage.jsx';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section
      id="gallery-section"
      className="w-full py-20 px-5 sm:px-6 lg:px-12 bg-background scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] text-primary uppercase tracking-[0.18em] font-bold">
              Visual Atmosphere
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-on-surface mt-1 tracking-tight">
              Glimpse Into The Dining Room
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap"
          >
            <Camera className="w-4 h-4" />
            <span>Follow @BatidosPatna</span>
          </a>
        </div>

        {/* 3-Photo Bento Grid Layout matching natural orientations */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
          <div className="md:col-span-7 flex flex-col gap-4">
            {GALLERY_ITEMS.slice(0, 2).map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="relative aspect-[16/9] md:aspect-auto md:h-[290px] w-full rounded-2xl overflow-hidden shadow-sm group bg-surface-container text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label={`View ${item.title} full size`}
              >
                {item.rotate90 ? (
                  <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                    <div className="relative aspect-[16/9] min-w-full min-h-full shrink-0 group-hover:scale-105 transition-transform duration-500">
                      <ResilientImage
                        src={item.image}
                        alt={item.alt}
                        fallbackLabel={item.title}
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 w-[56.25%] h-[177.78%] max-w-none object-cover"
                      />
                    </div>
                  </div>
                ) : (
                  <ResilientImage
                    src={item.image}
                    alt={item.alt}
                    fallbackLabel={item.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-inverse-surface/15 to-transparent flex flex-col justify-end p-5 text-white opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-300">
                  <p className="text-base font-semibold">{item.title}</p>
                  <p className="text-xs text-surface-dim mt-0.5 line-clamp-2">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>

          {GALLERY_ITEMS[2] && (
            <button
              key={GALLERY_ITEMS[2].id}
              type="button"
              onClick={() => setSelectedIndex(2)}
              className="md:col-span-5 relative aspect-[2/3] md:aspect-auto md:h-[596px] w-full rounded-2xl overflow-hidden shadow-sm group bg-surface-container text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={`View ${GALLERY_ITEMS[2].title} full size`}
            >
              <ResilientImage
                src={GALLERY_ITEMS[2].image}
                alt={GALLERY_ITEMS[2].alt}
                fallbackLabel={GALLERY_ITEMS[2].title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-inverse-surface/15 to-transparent flex flex-col justify-end p-5 text-white opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-300">
                <p className="text-lg font-semibold">{GALLERY_ITEMS[2].title}</p>
                <p className="text-xs text-surface-dim mt-0.5 line-clamp-2">
                  {GALLERY_ITEMS[2].caption}
                </p>
              </div>
            </button>
          )}
        </div>

        {/* Extra Photos Revealed by Explore More */}
        {GALLERY_ITEMS.length > 3 && (
          <div className="space-y-6 pt-2">
            {showMore && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {GALLERY_ITEMS.slice(3).map((item, offset) => {
                  const idx = offset + 3;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden shadow-sm group bg-surface-container text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      aria-label={`View ${item.title} full size`}
                    >
                      <ResilientImage
                        src={item.image}
                        alt={item.alt}
                        fallbackLabel={item.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-inverse-surface/15 to-transparent flex flex-col justify-end p-5 text-white opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-300">
                        <p className="text-base font-semibold">{item.title}</p>
                        <p className="text-xs text-surface-dim mt-0.5 line-clamp-2">
                          {item.caption}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setShowMore((prev) => !prev)}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-surface-container-lowest border border-outline-variant/60 text-on-surface text-sm font-semibold hover:border-primary hover:text-primary hover:bg-surface-container-low transition-all shadow-sm whitespace-nowrap"
              >
                <span>
                  {showMore
                    ? 'Show Less'
                    : `Explore More (${GALLERY_ITEMS.length - 3} More Photos)`}
                </span>
                {showMore ? (
                  <ChevronUp className="w-4 h-4 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 shrink-0" />
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeItem && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[110] bg-inverse-surface/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close gallery lightbox"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex(
                (selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
              );
            }}
            aria-label="Previous image"
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-4xl w-full space-y-4 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            {activeItem.rotate90 ? (
              <div className="relative aspect-[16/9] w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-2xl bg-black/30">
                <ResilientImage
                  src={activeItem.image}
                  alt={activeItem.alt}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 w-[56.25%] h-[177.78%] max-w-none object-cover"
                />
              </div>
            ) : (
              <div className="rounded-2xl overflow-hidden shadow-2xl max-h-[72vh] bg-black/30">
                <ResilientImage
                  src={activeItem.image}
                  alt={activeItem.alt}
                  className="w-full h-full max-h-[72vh] object-contain mx-auto"
                />
              </div>
            )}
            <div className="text-white space-y-1">
              <h3 className="font-display text-2xl font-semibold">{activeItem.title}</h3>
              <p className="text-sm text-surface-dim max-w-xl mx-auto">{activeItem.caption}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length);
            }}
            aria-label="Next image"
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
