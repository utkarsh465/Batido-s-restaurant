import { useEffect, useState } from 'react';
import { Calendar, Receipt, Trash2, X } from 'lucide-react';
import { formatINR } from '../data/restaurantData.js';

export function ActivityDrawer({
  isOpen,
  reservations,
  orders,
  onClose,
  onCancelReservation,
}) {
  const [tab, setTab] = useState('reservations');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      <div
        className={`fixed inset-0 z-[90] bg-inverse-surface/45 backdrop-blur-[2px] transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Guest Reservations and Orders"
        className={`fixed inset-y-0 right-0 w-full sm:w-[400px] bg-surface-container-lowest shadow-2xl z-[95] transform transition-transform duration-300 ease-in-out flex flex-col max-w-full ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-5 sm:p-6 bg-surface-container-low flex items-center justify-between border-b border-surface-container">
          <h2 className="text-lg font-semibold text-on-surface">Guest Activity</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close guest activity drawer"
            className="p-1.5 rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 pt-4">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-surface-container-low border border-surface-container">
            <button
              type="button"
              onClick={() => setTab('reservations')}
              className={`py-2 rounded-full text-xs font-semibold transition-colors ${
                tab === 'reservations'
                  ? 'bg-on-surface text-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Reservations ({reservations.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('orders')}
              className={`py-2 rounded-full text-xs font-semibold transition-colors ${
                tab === 'orders'
                  ? 'bg-on-surface text-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Orders ({orders.length})
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {tab === 'reservations' ? (
            reservations.length === 0 ? (
              <div className="py-12 text-center space-y-2 text-on-surface-variant">
                <Calendar className="w-8 h-8 mx-auto opacity-50" />
                <p className="text-sm font-semibold text-on-surface">No table bookings yet</p>
                <p className="text-xs">Confirmed reservations will appear here.</p>
              </div>
            ) : (
              reservations.map((res) => (
                <div
                  key={res.id}
                  className="p-4 rounded-2xl bg-surface-container-low border border-surface-container space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-mono font-bold text-primary">{res.id}</p>
                      <p className="text-sm font-semibold text-on-surface mt-0.5">
                        {res.fullName}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onCancelReservation(res.id)}
                      aria-label={`Cancel reservation ${res.id}`}
                      className="p-1.5 rounded-full text-on-surface-variant hover:text-error hover:bg-error-container/40 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-on-surface-variant tabular-nums">
                    {res.date} · {res.timeSlot}
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    {res.guests} · {res.seatingArea}
                  </p>
                  {res.experience && (
                    <p className="text-xs font-semibold text-secondary">{res.experience}</p>
                  )}
                </div>
              ))
            )
          ) : orders.length === 0 ? (
            <div className="py-12 text-center space-y-2 text-on-surface-variant">
              <Receipt className="w-8 h-8 mx-auto opacity-50" />
              <p className="text-sm font-semibold text-on-surface">No past orders yet</p>
              <p className="text-xs">Completed tasting orders will be archived here.</p>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="p-4 rounded-2xl bg-surface-container-low border border-surface-container space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-primary">{order.id}</span>
                  <span className="text-xs font-bold text-on-surface tabular-nums">
                    {formatINR(order.total)}
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant capitalize">
                  {order.fulfillment} · {order.addressOrTable}
                </p>
                <div className="text-xs text-on-surface pt-1 border-t border-surface-container space-y-0.5">
                  {order.items.map((item) => (
                    <p key={item.dishId} className="truncate">
                      {item.quantity}× {item.name}
                    </p>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </>
  );
}
