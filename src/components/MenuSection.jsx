import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Flame, Minus, Plus, Search, ShoppingBag, Star, UtensilsCrossed, X } from 'lucide-react';
import { MENU_CATEGORIES, formatINR } from '../data/restaurantData.js';
import { ResilientImage } from './ResilientImage.jsx';

const BADGE_TONE_CLASSES = {
  secondary: 'bg-secondary-fixed text-on-secondary-fixed font-bold',
  surface: 'bg-surface-container-high text-on-surface font-semibold',
  primary: 'bg-primary-fixed text-on-primary-fixed font-bold',
  tertiary: 'bg-tertiary-fixed text-on-tertiary-fixed font-semibold',
};

function DietMark({ dietary }) {
  const isVeg = dietary === 'Veg';
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wide whitespace-nowrap shrink-0 ${
        isVeg ? 'text-emerald-700' : 'text-[#a83300]'
      }`}
    >
      <span
        className={`w-3.5 h-3.5 rounded-[3px] border-[1.5px] flex items-center justify-center shrink-0 ${
          isVeg ? 'border-emerald-700' : 'border-[#a83300]'
        }`}
        aria-hidden="true"
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            isVeg ? 'bg-emerald-700' : 'bg-[#a83300]'
          }`}
        />
      </span>
      <span>{isVeg ? 'Veg' : 'Non-Veg'}</span>
    </span>
  );
}

export function MenuSection({
  dishes,
  cartItems,
  activeCategory,
  onCategoryChange,
  onAddToCart,
  onUpdateQuantity,
  onSelectDish,
  onOpenCart,
  cartCount,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState('ALL');

  const [showAll, setShowAll] = useState(false);

  const INITIAL_VISIBLE_COUNT = 6;
  const isUnfiltered =
    activeCategory === 'all' && dietaryFilter === 'ALL' && !searchQuery.trim();

  const cartQtyMap = useMemo(() => {
    const map = new Map();
    for (const item of cartItems) {
      map.set(item.dishId, item.quantity);
    }
    return map;
  }, [cartItems]);

  const filteredDishes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return dishes.filter((dish) => {
      const matchesCategory =
        activeCategory === 'all' || dish.categories.includes(activeCategory);
      const matchesDietary =
        dietaryFilter === 'ALL' || dish.dietary === dietaryFilter;
      const matchesSearch =
        !query ||
        dish.name.toLowerCase().includes(query) ||
        dish.description.toLowerCase().includes(query) ||
        dish.region.toLowerCase().includes(query) ||
        dish.originNote.toLowerCase().includes(query);
      return matchesCategory && matchesDietary && matchesSearch;
    });
  }, [dishes, activeCategory, dietaryFilter, searchQuery]);

  const visibleDishes = useMemo(() => {
    if (!isUnfiltered || showAll) {
      return filteredDishes;
    }
    return filteredDishes.slice(0, INITIAL_VISIBLE_COUNT);
  }, [filteredDishes, isUnfiltered, showAll]);

  const hiddenCount =
    isUnfiltered && filteredDishes.length > INITIAL_VISIBLE_COUNT
      ? filteredDishes.length - INITIAL_VISIBLE_COUNT
      : 0;

  const resetFilters = () => {
    onCategoryChange('all');
    setDietaryFilter('ALL');
    setSearchQuery('');
  };

  return (
    <section
      id="menu-catalog"
      className="w-full py-20 px-5 sm:px-6 lg:px-12 bg-background scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] text-primary uppercase tracking-[0.18em] font-bold">
              Indian Kitchen Catalog
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-on-surface mt-1 tracking-tight">
              Authentic Veg &amp; Non-Veg Classics
            </h2>
            <p className="text-[15px] text-on-surface-variant mt-2 max-w-2xl leading-relaxed">
              From smoky clay-tandoor kebabs and slow-simmered curries to matka dum biryani,
              South Indian tiffin and warm royal mithai.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary text-xs sm:text-sm font-semibold shadow-sm hover:bg-primary-container transition-all whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="tabular-nums">View Active Tray ({cartCount})</span>
            </button>
          </div>
        </div>

        {/* Filter Controls Row */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          {/* Category Filter Tabs */}
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
            role="tablist"
            aria-label="Menu categories"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(category.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-on-surface text-surface shadow-sm'
                      : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Search & Veg / Non-Veg Filters */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="relative flex-1 sm:flex-none sm:w-52">
              <Search className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search biryani, paneer..."
                aria-label="Search Indian menu dishes"
                className="w-full pl-9 pr-8 py-2 rounded-full bg-surface-container-low border border-surface-container text-xs text-on-surface placeholder:text-on-surface-variant/70 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1 p-1 rounded-full bg-surface-container-low border border-surface-container">
              {[
                { id: 'ALL', label: 'All' },
                { id: 'Veg', label: 'Veg' },
                { id: 'Non-Veg', label: 'Non-Veg' },
              ].map((diet) => (
                <button
                  key={diet.id}
                  type="button"
                  onClick={() => setDietaryFilter(diet.id)}
                  className={`px-3.5 py-1 rounded-full text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    dietaryFilter === diet.id
                      ? diet.id === 'Veg'
                        ? 'bg-emerald-700 text-white shadow-sm'
                        : diet.id === 'Non-Veg'
                          ? 'bg-primary text-white shadow-sm'
                          : 'bg-surface-container-lowest text-on-surface shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {diet.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filteredDishes.length === 0 ? (
          <div className="py-16 px-6 rounded-3xl bg-surface-container-low text-center space-y-3 border border-surface-container">
            <p className="font-display text-2xl text-on-surface">
              No dishes match your current filters
            </p>
            <p className="text-sm text-on-surface-variant">
              Try clearing your search term or switching between Veg, Non-Veg, and All Dishes.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-2 inline-flex items-center px-5 py-2.5 rounded-full bg-on-surface text-surface text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              Show All Dishes
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Unified Menu Card Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {visibleDishes.map((dish) => {
                const qtyInCart = cartQtyMap.get(dish.id) ?? 0;
                return (
                  <article
                    key={dish.id}
                    className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group border border-surface-container/60"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectDish(dish)}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-surface-container text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                      aria-label={`View details for ${dish.name}`}
                    >
                      {dish.image ? (
                        <ResilientImage
                          src={dish.image}
                          alt={dish.imageAlt}
                          fallbackLabel={dish.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-surface-container via-surface-container-low to-secondary-fixed/40 group-hover:scale-105 transition-transform duration-500">
                          <div className="w-12 h-12 rounded-full bg-surface-container-lowest/80 border border-surface-container flex items-center justify-center text-primary shadow-sm mb-3">
                            <UtensilsCrossed className="w-5 h-5" />
                          </div>
                          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                            {dish.region}
                          </span>
                          <span className="font-display text-lg font-medium text-on-surface mt-1 leading-snug max-w-[200px]">
                            {dish.name}
                          </span>
                        </div>
                      )}

                      <span
                        className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] flex items-center gap-1 shadow-sm ${BADGE_TONE_CLASSES[dish.badgeTone]}`}
                      >
                        {dish.badge === "Chef's Choice" && (
                          <Star className="w-3 h-3 fill-current shrink-0" />
                        )}
                        {dish.badge === 'Bestseller' && (
                          <Flame className="w-3 h-3 fill-current shrink-0" />
                        )}
                        <span>{dish.badge}</span>
                      </span>
                      <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-surface-container-lowest/95 backdrop-blur-sm shadow-sm">
                        <DietMark dietary={dish.dietary} />
                      </span>
                    </button>

                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-secondary text-xs font-semibold flex items-center gap-1 tabular-nums">
                            ★ {dish.rating.toFixed(1)} ({dish.reviewCount})
                          </span>
                          <span className="text-base font-bold text-primary tabular-nums">
                            {formatINR(dish.price)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectDish(dish)}
                          className="text-left mt-1.5 group/title"
                        >
                          <h3 className="text-lg font-semibold text-on-surface leading-snug group-hover/title:text-primary transition-colors">
                            {dish.name}
                          </h3>
                        </button>
                        <p className="text-[13px] text-on-surface-variant mt-1.5 leading-relaxed">
                          {dish.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-surface-container/70 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-on-surface-variant truncate">
                          {dish.region} · {dish.originNote}
                        </span>
                        {qtyInCart > 0 ? (
                          <div className="inline-flex items-center gap-1.5 bg-primary text-on-primary px-2 py-1 rounded-full shadow-sm shrink-0">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(dish.id, -1)}
                              aria-label={`Remove one ${dish.name}`}
                              className="w-6 h-6 rounded-full hover:bg-primary-container flex items-center justify-center transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-bold tabular-nums min-w-[16px] text-center">
                              {qtyInCart}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(dish.id, 1)}
                              aria-label={`Add one more ${dish.name}`}
                              className="w-6 h-6 rounded-full hover:bg-primary-container flex items-center justify-center transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onAddToCart(dish)}
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary text-xs font-semibold hover:bg-primary-container transition-colors shadow-sm whitespace-nowrap shrink-0"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add to Order</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* See More / Show Less Toggle */}
            {hiddenCount > 0 && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-surface-container-lowest border border-outline-variant/60 text-on-surface text-sm font-semibold hover:border-primary hover:text-primary hover:bg-surface-container-low transition-all shadow-sm whitespace-nowrap"
                >
                  <span>
                    {showAll ? 'Show Less Menu' : `See More (${hiddenCount} More Dishes)`}
                  </span>
                  {showAll ? (
                    <ChevronUp className="w-4 h-4 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 shrink-0" />
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
