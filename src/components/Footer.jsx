import { useState } from 'react';
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  Share2,
  UtensilsCrossed,
  Wine,
} from 'lucide-react';

export function Footer({ onNavigate, onShowToast }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      onShowToast('Please enter a valid email address.');
      return;
    }
    setSubscribed(true);
    setEmail('');
    onShowToast('Welcome to our private sommelier dispatch.');
  };

  return (
    <footer className="w-full bg-inverse-surface text-inverse-on-surface pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
        {/* Brand Column */}
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => onNavigate('hero-section')}
            className="font-display text-2xl font-medium text-surface-bright hover:text-primary-fixed transition-colors"
          >
            Batido&apos;s
          </button>
          <p className="text-[14px] text-surface-dim leading-relaxed">
            An elevated multi-cuisine atelier blending seasonal organic harvests, open-flame
            artistry, and modern continental nuances.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('menu-catalog')}
              aria-label="Explore Seasonal Menu"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-surface-bright"
            >
              <UtensilsCrossed className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (navigator.clipboard) {
                  navigator.clipboard.writeText(window.location.href).catch(() => {});
                }
                onShowToast('Link copied to share with your dining party.');
              }}
              aria-label="Share Batido's"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-surface-bright"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('offers-section')}
              aria-label="View Tasting Flights"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-surface-bright"
            >
              <Wine className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation Column */}
        <div className="space-y-3">
          <h3 className="text-base font-semibold text-surface-bright">Curated Navigation</h3>
          <ul className="space-y-2 text-[14px]">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('menu-catalog')}
                className="text-surface-dim hover:text-surface-bright transition-colors"
              >
                Seasonal Menu
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('about-section')}
                className="text-surface-dim hover:text-surface-bright transition-colors"
              >
                Chef&apos;s Atelier &amp; Philosophy
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('offers-section')}
                className="text-surface-dim hover:text-surface-bright transition-colors"
              >
                Exclusive Tasting Flights
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('reservation-anchor')}
                className="text-surface-dim hover:text-surface-bright transition-colors"
              >
                Private Dining Bookings
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('reviews-section')}
                className="text-surface-dim hover:text-surface-bright transition-colors"
              >
                Patron Reviews &amp; Awards
              </button>
            </li>
          </ul>
        </div>

        {/* Hours & Location */}
        <div className="space-y-3">
          <h3 className="text-base font-semibold text-surface-bright">
            Service Hours &amp; Location
          </h3>
          <div className="space-y-2 text-[13px] text-surface-dim">
            <p className="text-surface-bright font-semibold">Lunch &amp; Degustation</p>
            <p className="tabular-nums">Mon – Sun: 12:00 PM – 3:30 PM</p>
            <p className="text-surface-bright font-semibold pt-1">
              Dinner &amp; Cocktail Lounge
            </p>
            <p className="tabular-nums">Mon – Sun: 6:30 PM – 11:30 PM</p>
          </div>
          <div className="pt-2 space-y-1 text-[13px] text-surface-dim">
            <p className="text-surface-bright font-semibold">Dining Room Address</p>
            <p>Near RPS More, Bailey Road, Patna, Bihar, India</p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=RPS+More+Bailey+Road+Patna+Bihar+India"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-primary-fixed-dim hover:text-surface-bright pt-1 transition-colors"
            >
              <MapPin className="w-4 h-4 shrink-0" />
              <span>View Interactive Map</span>
            </a>
          </div>
        </div>

        {/* Reserve & Connect */}
        <div className="space-y-4">
          <h3 className="text-base font-semibold text-surface-bright">Reserve &amp; Connect</h3>
          <a
            href="https://wa.me/?text=Hello%20Batido%27s%2C%20I%20would%20like%20to%20order."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-surface-bright text-xs font-semibold transition-colors w-full justify-center"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>WhatsApp Direct Ordering</span>
          </a>

          <div className="pt-2">
            <p className="text-[13px] text-surface-dim mb-2.5 leading-relaxed">
              Join our private sommelier dispatch for secret cellar releases &amp; seasonal
              preview nights.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-xs text-primary-fixed font-semibold py-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>You&apos;re subscribed to the dispatch.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address for newsletter"
                  className="bg-white/10 text-surface-bright placeholder:text-surface-dim px-3.5 py-2 rounded-full text-xs w-full outline-none focus:ring-1 focus:ring-primary"
                />
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary-container text-on-primary px-4 py-2 rounded-full text-xs font-semibold transition-colors shrink-0"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[13px] text-surface-dim">
        <p>© 2025 Batido&apos;s Hospitality Group. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() =>
              onShowToast('Privacy Policy: Guest data stays locally in your browser.')
            }
            className="hover:text-surface-bright transition-colors"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() =>
              onShowToast('Terms of Service: Free cancellation up to 4 hours before seating.')
            }
            className="hover:text-surface-bright transition-colors"
          >
            Terms of Service
          </button>
          <button
            type="button"
            onClick={() => onNavigate('reservation-anchor')}
            className="hover:text-surface-bright transition-colors"
          >
            Concierge Desk
          </button>
        </div>
      </div>
    </footer>
  );
}
