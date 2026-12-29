import { useState } from 'react';
import { Menu, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/restaurantData.js';
import { ResilientImage } from './ResilientImage.jsx';

const NAV_ITEMS = [
  { id: 'menu-catalog', label: 'Menu' },
  { id: 'about-section', label: 'About' },
  { id: 'offers-section', label: 'Special Offers' },
  { id: 'gallery-section', label: 'Gallery' },
  { id: 'reviews-section', label: 'Reviews' },
  { id: 'reservation-anchor', label: 'Contact' },
];

export function Header({
  activeSection,
  cartCount,
  activityCount,
  onOpenCart,
  onOpenActivity,
  onNavigate,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-50 bg-surface-container-lowest/92 backdrop-blur-xl shadow-md border-b border-surface-container">
      <div className="h-20 max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 flex items-center justify-between gap-4 sm:gap-6">
        {/* Brand Zone */}
        <button
          type="button"
          onClick={() => handleLinkClick('hero-section')}
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-lg shrink-0 text-left"
        >
          <ResilientImage
            src={BRAND_ASSETS.logo}
            alt="Batido's Logo"
            className="h-14 sm:h-16 w-auto object-contain mix-blend-multiply"
            loading="eager"
          />
          <div className="flex flex-col justify-center">
            <span className="font-display text-xl md:text-2xl font-bold tracking-tight text-on-surface leading-tight group-hover:text-primary transition-colors whitespace-nowrap">
              Batido&apos;s
            </span>
            <span className="hidden sm:block text-[10px] uppercase tracking-[0.18em] font-bold text-primary leading-none mt-1 whitespace-nowrap">
              Indian &amp; cultural
            </span>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden xl:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`text-sm transition-colors duration-200 whitespace-nowrap shrink-0 relative py-1 ${
                  isActive
                    ? 'text-primary font-bold'
                    : 'text-on-surface font-semibold hover:text-primary'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-primary rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Action Cluster */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href="https://wa.me/?text=Hello%20Batido%27s%2C%20I%20would%20like%20to%20place%20an%20order."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-colors shadow-sm whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-primary" />
            <span>WhatsApp Order</span>
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`View Tasting Order Cart (${cartCount} items)`}
            className="relative p-2.5 rounded-full bg-surface-container-lowest text-on-surface hover:bg-surface-container transition-colors shadow-sm border border-surface-container flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-on-primary text-[11px] min-w-[20px] h-5 px-1 rounded-full flex items-center justify-center font-bold tabular-nums shadow-sm">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenActivity}
            aria-label="My Reservations and Orders"
            title="My Reservations & Orders"
            className="relative flex items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <ResilientImage
              src={BRAND_ASSETS.chefPortrait}
              alt="Guest profile and bookings"
              className="w-10 h-10 rounded-full object-cover ring-2 ring-primary/20 shadow-sm hover:ring-primary/60 transition-all"
              loading="eager"
            />
            {activityCount > 0 && (
              <span className="absolute -bottom-0.5 -right-0.5 bg-secondary text-on-secondary text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold tabular-nums ring-2 ring-surface-container-lowest">
                {activityCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="xl:hidden p-2 rounded-full text-on-surface hover:bg-surface-container transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer Nav */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-surface-container bg-surface-container-lowest px-5 py-4 space-y-2 shadow-lg">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`text-left px-3 py-2.5 rounded-xl text-sm transition-colors ${
                    isActive
                      ? 'bg-primary-fixed text-on-primary-fixed font-bold'
                      : 'text-on-surface hover:bg-surface-container-low font-medium'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="sm:hidden flex flex-col gap-2 pt-2">
            <a
              href="https://wa.me/?text=Hello%20Batido%27s%2C%20I%20would%20like%20to%20place%20an%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-primary" />
              WhatsApp Order
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
