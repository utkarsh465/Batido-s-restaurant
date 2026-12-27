import { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import {
  PARTY_SIZES,
  SEATING_AREAS,
  TIME_SLOTS,
} from '../data/restaurantData.js';
import { RestaurantMap } from './RestaurantMap.jsx';

const getDefaultDate = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
};

export function ReservationSection({ preset, onConfirmReservation }) {
  const [date, setDate] = useState(getDefaultDate);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [guests, setGuests] = useState(PARTY_SIZES[0]);
  const [seatingArea, setSeatingArea] = useState(SEATING_AREAS[0]);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedExperience, setSelectedExperience] = useState(undefined);
  const [error, setError] = useState(null);
  const [confirmed, setConfirmed] = useState(null);

  useEffect(() => {
    if (!preset) return;
    if (preset.seatingArea) setSeatingArea(preset.seatingArea);
    if (preset.timeSlot) setTimeSlot(preset.timeSlot);
    if (preset.experience !== undefined) {
      setSelectedExperience(preset.experience);
    }
    setConfirmed(null);
    setError(null);
  }, [preset]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();

    if (!date) {
      setError('Please select a dining date.');
      return;
    }
    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone number.');
      return;
    }

    setError(null);
    const record = {
      id: `BT-${Math.floor(100000 + Math.random() * 900000)}`,
      date,
      timeSlot,
      guests,
      seatingArea,
      fullName: trimmedName,
      phone: trimmedPhone,
      notes: notes.trim(),
      experience: selectedExperience,
      createdAt: new Date().toISOString(),
    };

    onConfirmReservation(record);
    setConfirmed(record);
    setFullName('');
    setPhone('');
    setNotes('');
    setSelectedExperience(undefined);
  };

  return (
    <section
      id="reservation-anchor"
      className="w-full py-20 px-5 sm:px-6 lg:px-12 bg-background scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Interactive Table Reservation */}
        <div className="lg:col-span-7 bg-surface-container-lowest p-7 sm:p-10 lg:p-12 rounded-3xl shadow-md space-y-6 border border-surface-container/60">
          <div>
            <span className="text-[11px] text-primary uppercase tracking-[0.18em] font-bold">
              Guaranteed Seating
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-on-surface mt-1 tracking-tight">
              Reserve Your Table
            </h2>
            <p className="text-[15px] text-on-surface-variant mt-1.5 leading-relaxed">
              We seat reservations and hold a limited number of counter stools for walk-in
              epicures.
            </p>
          </div>

          {confirmed ? (
            <div className="p-6 sm:p-8 rounded-2xl bg-surface-container-low border border-surface-container space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-7 h-7 text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-2xl font-semibold text-on-surface">
                    Reservation Confirmed
                  </h3>
                  <p className="text-sm text-on-surface-variant mt-0.5">
                    Reference <span className="font-mono font-bold text-on-surface">{confirmed.id}</span> · Confirmation prepared for {confirmed.phone}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-surface-container text-sm">
                <div>
                  <p className="text-xs text-on-surface-variant">Guest</p>
                  <p className="font-semibold text-on-surface">{confirmed.fullName}</p>
                </div>
                <div>
                  <p className="text-xs text-on-surface-variant">Date &amp; Time</p>
                  <p className="font-semibold text-on-surface tabular-nums">
                    {confirmed.date} · {confirmed.timeSlot.split('–')[0].trim()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-on-surface-variant">Party Size</p>
                  <p className="font-semibold text-on-surface">{confirmed.guests}</p>
                </div>
                <div>
                  <p className="text-xs text-on-surface-variant">Seating Area</p>
                  <p className="font-semibold text-on-surface">{confirmed.seatingArea}</p>
                </div>
                {confirmed.experience && (
                  <div className="sm:col-span-2">
                    <p className="text-xs text-on-surface-variant">Selected Experience</p>
                    <p className="font-semibold text-primary">{confirmed.experience}</p>
                  </div>
                )}
                {confirmed.notes && (
                  <div className="sm:col-span-2">
                    <p className="text-xs text-on-surface-variant">Special Notes</p>
                    <p className="text-on-surface">{confirmed.notes}</p>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setConfirmed(null)}
                className="w-full py-3 rounded-full bg-on-surface text-surface text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Book Another Table
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {selectedExperience && (
                <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-primary-fixed/60 border border-primary/20">
                  <div className="text-xs sm:text-sm">
                    <span className="font-semibold text-on-primary-fixed-variant">
                      Experience Selected:{' '}
                    </span>
                    <span className="font-bold text-on-primary-fixed">
                      {selectedExperience}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedExperience(undefined)}
                    aria-label="Clear selected experience"
                    className="p-1 rounded-full hover:bg-primary/10 text-on-primary-fixed"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="res-date" className="text-xs font-semibold text-on-surface">
                    Dining Date
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low border border-transparent focus:border-primary/30 text-on-surface text-sm outline-none focus:ring-2 focus:ring-primary/20 tabular-nums"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="res-time" className="text-xs font-semibold text-on-surface">
                    Time Slot
                  </label>
                  <select
                    id="res-time"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low border border-transparent focus:border-primary/30 text-on-surface text-sm outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="res-guests" className="text-xs font-semibold text-on-surface">
                    Guests Party Size
                  </label>
                  <select
                    id="res-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low border border-transparent focus:border-primary/30 text-on-surface text-sm outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    {PARTY_SIZES.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="res-seating" className="text-xs font-semibold text-on-surface">
                    Seating Area
                  </label>
                  <select
                    id="res-seating"
                    value={seatingArea}
                    onChange={(e) => setSeatingArea(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low border border-transparent focus:border-primary/30 text-on-surface text-sm outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    {SEATING_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="res-name" className="text-xs font-semibold text-on-surface">
                    Full Name
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Julian Vance"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low border border-transparent focus:border-primary/30 text-on-surface text-sm outline-none focus:ring-2 focus:ring-primary/20 placeholder:text-on-surface-variant/60"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="res-phone" className="text-xs font-semibold text-on-surface">
                    Phone Number
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98201 55198"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low border border-transparent focus:border-primary/30 text-on-surface text-sm outline-none focus:ring-2 focus:ring-primary/20 placeholder:text-on-surface-variant/60 tabular-nums"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="res-notes" className="text-xs font-semibold text-on-surface">
                  Special Notes &amp; Dietary Restrictions
                </label>
                <input
                  id="res-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Anniversary celebration, seafood allergy, preferred sommelier recommendation..."
                  className="w-full px-4 py-3 rounded-lg bg-surface-container-low border border-transparent focus:border-primary/30 text-on-surface text-sm outline-none focus:ring-2 focus:ring-primary/20 placeholder:text-on-surface-variant/60"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-xs font-semibold text-error bg-error-container/50 px-4 py-2.5 rounded-lg"
                >
                  {error}
                </p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirm Instant Table Reservation</span>
                </button>
              </div>
              <p className="text-xs text-on-surface-variant text-center">
                Instant confirmation saved to your guest log · No cancellation fee up to 4 hours
                prior.
              </p>
            </form>
          )}
        </div>

        {/* Right: Location, Map & Hours */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-7 sm:p-8 rounded-3xl bg-surface-container-lowest shadow-md space-y-6 border border-surface-container/60">
            <div>
              <span className="text-[11px] text-primary uppercase tracking-[0.18em] font-bold">
                Directions &amp; Hours
              </span>
              <h3 className="font-display text-3xl font-medium text-on-surface mt-1 tracking-tight">
                RPS More, Patna
              </h3>
              <p className="text-[15px] text-on-surface-variant mt-1">
                Near RPS More, Bailey Road, Patna, Bihar, India
              </p>
            </div>

            {/* Interactive Google Map of India & RPS More, Patna */}
            <RestaurantMap />

            <div className="space-y-1 text-[13px]">
              <div className="flex justify-between items-center py-2.5 border-b border-surface-container">
                <span className="text-on-surface-variant">Lunch &amp; Degustation</span>
                <span className="font-semibold text-on-surface tabular-nums">
                  Daily 12:00 PM – 3:30 PM
                </span>
              </div>
              <div className="flex justify-between items-center py-2.5 border-b border-surface-container">
                <span className="text-on-surface-variant">Dinner &amp; Hearth Service</span>
                <span className="font-semibold text-on-surface tabular-nums">
                  Daily 5:30 PM – 11:30 PM
                </span>
              </div>
              <div className="flex justify-between items-center py-2.5">
                <span className="text-on-surface-variant">Cocktail Lounge</span>
                <span className="font-semibold text-on-surface tabular-nums">
                  Until 1:00 AM (Fri &amp; Sat)
                </span>
              </div>
            </div>

            {/* Direct Ordering WhatsApp Banner */}
            <div className="p-4 rounded-xl bg-surface-container-low flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <MessageCircle className="w-6 h-6 text-primary shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-on-surface">
                    Need Private Event or Pickup?
                  </p>
                  <p className="text-xs text-on-surface-variant truncate">
                    Instant Concierge Desk on WhatsApp
                  </p>
                </div>
              </div>
              <a
                href="https://wa.me/?text=Hello%20Batido%27s%20Concierge%2C%20I%20would%20like%20assistance%20with%20a%20private%20event%20or%20pickup."
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-on-surface text-surface text-[11px] font-bold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
              >
                Chat Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
