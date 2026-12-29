import { useCallback, useEffect, useRef, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import {
  DISHES,
  INITIAL_CART_ITEMS,
  SEATING_AREAS,
  TIME_SLOTS,
} from './data/restaurantData.js';
import { Header } from './components/Header.jsx';
import { HeroSection } from './components/HeroSection.jsx';
import { HighlightStrip } from './components/HighlightStrip.jsx';
import { MenuSection } from './components/MenuSection.jsx';
import { DishModal } from './components/DishModal.jsx';
import { PhilosophySection } from './components/PhilosophySection.jsx';
import { ChefSpotlight } from './components/ChefSpotlight.jsx';
import { ExperiencesSection } from './components/ExperiencesSection.jsx';
import { GallerySection } from './components/GallerySection.jsx';
import { ReviewsSection } from './components/ReviewsSection.jsx';
import { ReservationSection } from './components/ReservationSection.jsx';
import { ReservationCelebration } from './components/ReservationCelebration.jsx';
import { CartDrawer } from './components/CartDrawer.jsx';
import { ActivityDrawer } from './components/ActivityDrawer.jsx';
import { Footer } from './components/Footer.jsx';
import { Toast } from './components/Toast.jsx';

const STORAGE_KEYS = {
  cart: 'urban_plate_cart_v2',
  reservations: 'urban_plate_reservations_v1',
  orders: 'urban_plate_orders_v1',
};

const SECTION_IDS = [
  'menu-catalog',
  'about-section',
  'offers-section',
  'gallery-section',
  'reviews-section',
  'reservation-anchor',
];

function loadFromStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cartItems, setCartItems] = useState(() =>
    loadFromStorage(STORAGE_KEYS.cart, INITIAL_CART_ITEMS)
  );
  const [reservations, setReservations] = useState(() =>
    loadFromStorage(STORAGE_KEYS.reservations, [])
  );
  const [orders, setOrders] = useState(() =>
    loadFromStorage(STORAGE_KEYS.orders, [])
  );

  const [activeCategory, setActiveCategory] = useState('all');
  const [activeSection, setActiveSection] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [activityOpen, setActivityOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState(null);
  const [reservationPreset, setReservationPreset] = useState(null);
  const [celebrationReservation, setCelebrationReservation] = useState(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const toastTimerRef = useRef(null);
  const navLockRef = useRef(null);
  const navCorrectionTimerRef = useRef(null);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cartItems));
    } catch {
      // ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.reservations,
        JSON.stringify(reservations)
      );
    } catch {
      // ignore storage quota errors
    }
  }, [reservations]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    let rafId = null;

    const getHeaderHeight = () =>
      document.querySelector('header')?.getBoundingClientRect().height ?? 80;

    const updateActiveSection = () => {
      rafId = null;
      if (navLockRef.current) return;

      const headerHeight = getHeaderHeight();
      const probeY = window.scrollY + headerHeight + 120;
      const docBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;

      if (docBottom) {
        setActiveSection(SECTION_IDS[SECTION_IDS.length - 1]);
        return;
      }

      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= probeY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    const cancelNavLock = () => {
      if (navLockRef.current !== null) {
        window.clearTimeout(navLockRef.current);
        navLockRef.current = null;
      }
      if (navCorrectionTimerRef.current !== null) {
        window.clearTimeout(navCorrectionTimerRef.current);
        navCorrectionTimerRef.current = null;
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('wheel', cancelNavLock, { passive: true });
    window.addEventListener('touchstart', cancelNavLock, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      cancelNavLock();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('wheel', cancelNavLock);
      window.removeEventListener('touchstart', cancelNavLock);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3200);
  }, []);

  const scrollToSection = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (!el) return;

    if (navLockRef.current !== null) {
      window.clearTimeout(navLockRef.current);
    }
    if (navCorrectionTimerRef.current !== null) {
      window.clearTimeout(navCorrectionTimerRef.current);
    }

    const computeTargetTop = () => {
      if (sectionId === 'hero-section') return 0;
      const headerHeight =
        document.querySelector('header')?.getBoundingClientRect().height ?? 80;
      return Math.max(
        0,
        el.getBoundingClientRect().top + window.scrollY - headerHeight
      );
    };

    setActiveSection(sectionId === 'hero-section' ? '' : sectionId);
    window.scrollTo({ top: computeTargetTop(), behavior: 'smooth' });

    // Re-align once if images expanding above shifted the section during smooth scroll
    navCorrectionTimerRef.current = window.setTimeout(() => {
      navCorrectionTimerRef.current = null;
      const exactTop = computeTargetTop();
      if (Math.abs(window.scrollY - exactTop) > 12) {
        window.scrollTo({ top: exactTop, behavior: 'smooth' });
      }
    }, 550);

    navLockRef.current = window.setTimeout(() => {
      navLockRef.current = null;
    }, 1000);
  }, []);

  const handleAddToCart = useCallback(
    (dish, quantity = 1) => {
      setCartItems((prev) => {
        const existing = prev.find((item) => item.dishId === dish.id);
        if (existing) {
          return prev.map((item) =>
            item.dishId === dish.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [
          ...prev,
          {
            dishId: dish.id,
            name: dish.name,
            price: dish.price,
            quantity,
            image: dish.image,
          },
        ];
      });
      showToast(
        quantity > 1
          ? `Added ${quantity}× ${dish.name} to your tasting order tray.`
          : `Added ${dish.name} to your tasting order tray.`
      );
    },
    [showToast]
  );

  const handleUpdateQuantity = useCallback((dishId, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.dishId === dishId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((dishId) => {
    setCartItems((prev) => prev.filter((item) => item.dishId !== dishId));
  }, []);

  const handlePlaceOrder = useCallback(
    (order) => {
      setOrders((prev) => [order, ...prev]);
      setCartItems([]);
      showToast(`Order ${order.id} sent to our open-hearth kitchen!`);
    },
    [showToast]
  );

  const handleConfirmReservation = useCallback(
    (reservation) => {
      setReservations((prev) => [reservation, ...prev]);
      setCelebrationReservation(reservation);
      showToast(
        `Congratulations! You successfully reserved a table (${reservation.id}).`
      );
    },
    [showToast]
  );

  const handleCancelReservation = useCallback(
    (id) => {
      setReservations((prev) => prev.filter((res) => res.id !== id));
      showToast(`Reservation ${id} has been cancelled.`);
    },
    [showToast]
  );

  const handleSelectExperience = useCallback(
    (experience) => {
      setReservationPreset({
        seatingArea: experience.seatingDefault,
        timeSlot: experience.timeDefault,
        experience: `${experience.title} (${experience.schedule})`,
        nonce: Date.now(),
      });
      scrollToSection('reservation-anchor');
    },
    [scrollToSection]
  );

  const handleReserveCounter = useCallback(() => {
    setReservationPreset({
      seatingArea: SEATING_AREAS[1],
      timeSlot: TIME_SLOTS[2],
      experience: "Chef's Private Degustation Counter",
      nonce: Date.now(),
    });
    scrollToSection('reservation-anchor');
  }, [scrollToSection]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const activityCount = reservations.length + orders.length;

  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  const content = (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-[60] shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header
        activeSection={activeSection}
        cartCount={cartCount}
        activityCount={activityCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenActivity={() => setActivityOpen(true)}
        onNavigate={scrollToSection}
      />

      <main className="flex-1 w-full">
        <HeroSection
          onExploreMenu={() => scrollToSection('menu-catalog')}
          onBookTable={() => scrollToSection('reservation-anchor')}
          onInspectSignature={() => setSelectedDish(DISHES[0])}
        />

        <HighlightStrip />

        <MenuSection
          dishes={DISHES}
          cartItems={cartItems}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onAddToCart={(dish) => handleAddToCart(dish, 1)}
          onUpdateQuantity={handleUpdateQuantity}
          onSelectDish={setSelectedDish}
          onOpenCart={() => setCartOpen(true)}
          cartCount={cartCount}
        />

        <PhilosophySection />

        <ChefSpotlight onReserveCounter={handleReserveCounter} />

        <ExperiencesSection onSelectExperience={handleSelectExperience} />

        <GallerySection />

        <ReviewsSection onShowToast={showToast} />

        <ReservationSection
          preset={reservationPreset}
          onConfirmReservation={handleConfirmReservation}
        />
      </main>

      <Footer
        onNavigate={scrollToSection}
        onShowToast={showToast}
      />

      <DishModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAddMultiple={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
        onBrowseMenu={() => scrollToSection('menu-catalog')}
      />

      <ActivityDrawer
        isOpen={activityOpen}
        reservations={reservations}
        orders={orders}
        onClose={() => setActivityOpen(false)}
        onCancelReservation={handleCancelReservation}
      />

      <ReservationCelebration
        reservation={celebrationReservation}
        onClose={() => setCelebrationReservation(null)}
      />

      <Toast message={toastMessage} />
    </div>
  );

  if (!mapsApiKey) {
    return content;
  }

  return (
    <APIProvider
      apiKey={mapsApiKey}
      language="en"
      region="IN"
      libraries={['places', 'marker']}
    >
      {content}
    </APIProvider>
  );
}
