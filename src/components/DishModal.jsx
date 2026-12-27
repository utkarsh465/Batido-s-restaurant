import { useEffect, useState } from 'react';
import { Clock, Flame, Minus, Plus, Star, Wine, X } from 'lucide-react';
import { formatINR } from '../data/restaurantData.js';
import { ResilientImage } from './ResilientImage.jsx';

export function DishModal({ dish, onClose, onAddMultiple }) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [dish?.id]);

  useEffect(() => {
    if (!dish) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dish, onClose]);

  if (!dish) return null;

  const hasImage = Boolean(dish.image);
  const isVeg = dish.dietary === 'Veg';

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-inverse-surface/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      onClick={onClose}
    >
      <div
        className={`w-full ${
          hasImage ? 'max-w-3xl grid grid-cols-1 md:grid-cols-12' : 'max-w-xl'
        } bg-surface-container-lowest rounded-3xl overflow-hidden shadow-2xl max-h-[90vh]`}
        onClick={(e) => e.stopPropagation()}
      >
        {hasImage && (
          <div className="md:col-span-5 relative aspect-[4/3] md:aspect-auto md:min-h-[380px] bg-surface-container">
            <ResilientImage
              src={dish.image}
              alt={dish.imageAlt}
              fallbackLabel={dish.name}
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dish details"
              className="md:hidden absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-container-lowest/90 text-on-surface flex items-center justify-center shadow-md"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div
          className={`${
            hasImage ? 'md:col-span-7' : ''
          } p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-y-auto`}
        >
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.14em] font-bold">
                  <span className={isVeg ? 'text-emerald-700' : 'text-primary'}>
                    {dish.dietary}
                  </span>
                  <span aria-hidden="true" className="text-outline-variant">
                    ·
                  </span>
                  <span className="text-on-surface-variant">
                    {dish.region} · {dish.originNote}
                  </span>
                </div>
                <h3
                  id="dish-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-on-surface leading-tight"
                >
                  {dish.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dish details"
                className={`${
                  hasImage ? 'hidden md:flex' : 'flex'
                } w-9 h-9 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface-variant items-center justify-center transition-colors shrink-0`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-on-surface-variant">
              <span className="inline-flex items-center gap-1 text-secondary font-semibold tabular-nums">
                <Star className="w-3.5 h-3.5 fill-secondary" />
                {dish.rating.toFixed(1)} ({dish.reviewCount} reviews)
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-primary" />
                {dish.prepTime}
              </span>
              {dish.spiceLevel && (
                <span className="inline-flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-primary" />
                  {dish.spiceLevel}
                </span>
              )}
              <span className="text-base font-bold text-primary tabular-nums">
                {formatINR(dish.price)}
              </span>
            </div>

            <p className="text-sm text-on-surface-variant leading-relaxed">
              {dish.description}
            </p>

            <div className="space-y-2 pt-2 border-t border-surface-container">
              <p className="text-xs font-bold uppercase tracking-wider text-on-surface">
                Key Ingredients
              </p>
              <p className="text-xs sm:text-[13px] text-on-surface-variant leading-relaxed">
                {dish.ingredients.join(' · ')}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-surface-container-low flex items-center gap-3">
              <Wine className="w-5 h-5 text-primary shrink-0" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                  Best Paired With
                </p>
                <p className="text-xs sm:text-sm font-semibold text-on-surface">{dish.pairing}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 pt-2 border-t border-surface-container">
            <div className="inline-flex items-center gap-2 bg-surface-container-low px-2.5 py-1.5 rounded-full border border-surface-container">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-7 h-7 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-sm font-bold tabular-nums min-w-[20px] text-center">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(12, q + 1))}
                aria-label="Increase quantity"
                className="w-7 h-7 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddMultiple(dish, quantity);
                onClose();
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-primary text-on-primary text-sm font-semibold py-3 px-5 rounded-full hover:bg-primary-container transition-colors shadow-sm tabular-nums"
            >
              <span>Add to Order · {formatINR(dish.price * quantity)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
