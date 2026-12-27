import { useEffect, useMemo } from 'react';
import { CheckCircle2, Sparkles, X } from 'lucide-react';

const SPARKLE_COLORS = [
  '#fe932c',
  '#ffdcc3',
  '#a83300',
  '#ffb77d',
  '#ffdbd0',
  '#f59e0b',
  '#ffffff',
];

function createSparkleParticles() {
  const count = 42;
  return Array.from({ length: count }, (_, idx) => {
    const angle = (Math.PI * 2 * idx) / count + (Math.random() - 0.5) * 0.25;
    const distance = 120 + Math.random() * 340;
    const dx = Math.round(Math.cos(angle) * distance);
    const dy = Math.round(Math.sin(angle) * distance - 70);
    const size = 12 + Math.round(Math.random() * 18);
    const rot = Math.round((Math.random() - 0.5) * 260);
    const dur = (1.8 + Math.random() * 1.1).toFixed(2);
    const delay = (Math.random() * 0.35).toFixed(2);
    const color = SPARKLE_COLORS[idx % SPARKLE_COLORS.length];
    const isDiamond = idx % 3 === 0;
    const startX = 50 + (Math.random() - 0.5) * 16;
    const startY = 46 + (Math.random() - 0.5) * 12;

    return {
      id: idx,
      dx,
      dy,
      size,
      rot,
      dur,
      delay,
      color,
      isDiamond,
      startX,
      startY,
    };
  });
}

function FourPointStar({ color, size }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 1.5L14.8 9.2L22.5 12L14.8 14.8L12 22.5L9.2 14.8L1.5 12L9.2 9.2L12 1.5Z"
        fill={color}
      />
    </svg>
  );
}

export function ReservationCelebration({ reservation, onClose }) {
  const particles = useMemo(
    () => (reservation ? createSparkleParticles() : []),
    [reservation?.id]
  );

  useEffect(() => {
    if (!reservation) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [reservation, onClose]);

  if (!reservation) return null;

  return (
    <div
      className="fixed inset-0 z-[130] flex items-center justify-center p-4 sm:p-6 bg-inverse-surface/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="celebration-title"
      onClick={onClose}
    >
      {/* Full-Screen Sparkle Burst Layer */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden z-[131]"
        aria-hidden="true"
      >
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute animate-sparkle-burst"
            style={{
              left: `${p.startX}%`,
              top: `${p.startY}%`,
              '--dx': `${p.dx}px`,
              '--dy': `${p.dy}px`,
              '--rot': `${p.rot}deg`,
              '--dur': `${p.dur}s`,
              '--delay': `${p.delay}s`,
            }}
          >
            {p.isDiamond ? (
              <span
                className="block rounded-[2px] rotate-45 shadow-sm"
                style={{
                  width: `${Math.round(p.size * 0.55)}px`,
                  height: `${Math.round(p.size * 0.55)}px`,
                  backgroundColor: p.color,
                }}
              />
            ) : (
              <FourPointStar color={p.color} size={p.size} />
            )}
          </div>
        ))}
      </div>

      {/* Celebratory Greeting Card */}
      <div
        className="relative z-[132] w-full max-w-md bg-surface-container-lowest rounded-3xl p-7 sm:p-9 shadow-2xl border border-secondary-fixed text-center space-y-5 animate-greeting-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close celebration message"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface-variant flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Medallion Icon with Subtle Ambient Twinkles */}
        <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-secondary-fixed flex items-center justify-center text-primary shadow-sm">
            <Sparkles className="w-8 h-8" />
          </div>
          <span
            className="absolute top-0 right-1 animate-sparkle-twinkle"
            style={{ '--delay': '0.1s' }}
          >
            <FourPointStar color="#fe932c" size={16} />
          </span>
          <span
            className="absolute bottom-1 left-0 animate-sparkle-twinkle"
            style={{ '--delay': '0.6s' }}
          >
            <FourPointStar color="#a83300" size={14} />
          </span>
          <span
            className="absolute top-2 left-1 animate-sparkle-twinkle"
            style={{ '--delay': '1.1s' }}
          >
            <FourPointStar color="#ffb77d" size={12} />
          </span>
        </div>

        <div className="space-y-2">
          <h2
            id="celebration-title"
            className="font-display text-3xl sm:text-4xl font-semibold text-on-surface tracking-tight"
          >
            Congratulations!
          </h2>
          <p className="text-[15px] text-on-surface-variant leading-relaxed">
            You successfully reserved a table at{' '}
            <span className="font-semibold text-on-surface">Batido&apos;s</span>. We look
            forward to welcoming you,{' '}
            <span className="font-semibold text-primary">{reservation.fullName}</span>.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-surface-container-low border border-surface-container text-left space-y-2 text-xs sm:text-[13px]">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-surface-container">
            <span className="text-on-surface-variant">Confirmation ID</span>
            <span className="font-mono font-bold text-primary">{reservation.id}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-on-surface-variant">Date &amp; Time</span>
            <span className="font-semibold text-on-surface tabular-nums">
              {reservation.date} · {reservation.timeSlot.split('–')[0].trim()}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-on-surface-variant">Party Size</span>
            <span className="font-semibold text-on-surface">{reservation.guests}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-on-surface-variant">Seating</span>
            <span className="font-semibold text-on-surface text-right truncate max-w-[190px]">
              {reservation.seatingArea}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-3.5 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors shadow-md inline-flex items-center justify-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Wonderful, Thank You</span>
        </button>
      </div>
    </div>
  );
}
