import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ConciergeBell,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { formatINR } from '../data/restaurantData.js';

const TAX_RATE = 0.09;

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
  onBrowseMenu,
}) {
  const [step, setStep] = useState('cart');
  const [fulfillment, setFulfillment] = useState('delivery');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [addressOrTable, setAddressOrTable] = useState('');
  const [error, setError] = useState(null);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen && step === 'confirmed') {
      setStep('cart');
      setConfirmedOrder(null);
    }
  }, [isOpen, step]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (customerName.trim().length < 2) {
      setError('Please enter your name for the order.');
      return;
    }
    if (customerPhone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (fulfillment !== 'pickup' && addressOrTable.trim().length < 3) {
      setError(
        fulfillment === 'delivery'
          ? 'Please enter your delivery address.'
          : 'Please enter your table number.'
      );
      return;
    }

    setError(null);
    const order = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      items: items.map((i) => ({ ...i })),
      subtotal,
      tax,
      total,
      fulfillment,
      paymentMethod,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      addressOrTable:
        fulfillment === 'pickup' ? 'In-House Pickup Counter' : addressOrTable.trim(),
      createdAt: new Date().toISOString(),
    };

    onPlaceOrder(order);
    setConfirmedOrder(order);
    setStep('confirmed');
    setCustomerName('');
    setCustomerPhone('');
    setAddressOrTable('');
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[90] bg-inverse-surface/45 backdrop-blur-[2px] transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your Tasting Order"
        className={`fixed inset-y-0 right-0 w-full sm:w-[420px] bg-surface-container-lowest shadow-2xl z-[95] transform transition-transform duration-300 ease-in-out flex flex-col max-w-full ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 bg-surface-container-low flex items-center justify-between border-b border-surface-container">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => {
                  setStep('cart');
                  setError(null);
                }}
                aria-label="Back to cart"
                className="p-1.5 rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <ConciergeBell className="w-5 h-5 text-primary shrink-0" />
            <h2 className="text-lg font-semibold text-on-surface">
              {step === 'cart'
                ? 'Your Tasting Order'
                : step === 'checkout'
                  ? 'Complete Order'
                  : 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close tasting order drawer"
            className="p-1.5 rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {step === 'confirmed' && confirmedOrder ? (
          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            <div className="p-6 rounded-2xl bg-surface-container-low text-center space-y-3 border border-surface-container">
              <CheckCircle2 className="w-10 h-10 text-primary mx-auto" />
              <h3 className="font-display text-2xl font-semibold text-on-surface">
                Kitchen Is Preparing Your Order
              </h3>
              <p className="text-xs text-on-surface-variant">
                Order <span className="font-mono font-bold text-on-surface">{confirmedOrder.id}</span> · Estimated ready in 25–35 mins
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b border-surface-container">
                <span className="text-on-surface-variant">Guest</span>
                <span className="font-semibold text-on-surface">{confirmedOrder.customerName}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-surface-container">
                <span className="text-on-surface-variant">Service</span>
                <span className="font-semibold text-on-surface capitalize">
                  {confirmedOrder.fulfillment}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-surface-container">
                <span className="text-on-surface-variant">Destination</span>
                <span className="font-semibold text-on-surface text-right max-w-[200px] truncate">
                  {confirmedOrder.addressOrTable}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-surface-container">
                <span className="text-on-surface-variant">Payment</span>
                <span className="font-semibold text-on-surface uppercase">
                  {confirmedOrder.paymentMethod === 'table'
                    ? 'Pay at Table / COD'
                    : confirmedOrder.paymentMethod}
                </span>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                Ordered Courses
              </p>
              {confirmedOrder.items.map((item) => (
                <div
                  key={item.dishId}
                  className="flex justify-between text-sm text-on-surface tabular-nums"
                >
                  <span>
                    {item.quantity}× {item.name}
                  </span>
                  <span className="font-semibold">{formatINR(item.price * item.quantity)}</span>
                </div>
              ))}
              <div className="flex justify-between pt-3 border-t border-surface-container text-base font-bold text-on-surface tabular-nums">
                <span>Total Paid / Due</span>
                <span className="text-primary">{formatINR(confirmedOrder.total)}</span>
              </div>
            </div>
          </div>
        ) : step === 'checkout' ? (
          <form
            id="checkout-form"
            onSubmit={handleCheckoutSubmit}
            className="flex-1 overflow-y-auto p-6 space-y-5"
            noValidate
          >
            <div className="space-y-2">
              <p className="text-xs font-semibold text-on-surface">Fulfillment Mode</p>
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-full bg-surface-container-low border border-surface-container">
                {['delivery', 'pickup', 'dine-in'].map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setFulfillment(mode)}
                    className={`py-2 rounded-full text-xs font-semibold capitalize transition-colors ${
                      fulfillment === mode
                        ? 'bg-on-surface text-surface shadow-sm'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="co-name" className="text-xs font-semibold text-on-surface">
                Full Name
              </label>
              <input
                id="co-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Aarav Mehta"
                className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low border border-surface-container text-sm text-on-surface outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="co-phone" className="text-xs font-semibold text-on-surface">
                Phone Number
              </label>
              <input
                id="co-phone"
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="+91 98201 55198"
                className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low border border-surface-container text-sm text-on-surface outline-none focus:ring-2 focus:ring-primary/20 tabular-nums"
              />
            </div>

            {fulfillment !== 'pickup' && (
              <div className="space-y-1.5">
                <label htmlFor="co-dest" className="text-xs font-semibold text-on-surface">
                  {fulfillment === 'delivery' ? 'Delivery Address' : 'Table Number'}
                </label>
                <input
                  id="co-dest"
                  type="text"
                  value={addressOrTable}
                  onChange={(e) => setAddressOrTable(e.target.value)}
                  placeholder={
                    fulfillment === 'delivery'
                      ? 'Suite 14, Heritage Promenade'
                      : 'Table 12 – Main Dining Room'
                  }
                  className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low border border-surface-container text-sm text-on-surface outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            )}

            <div className="space-y-2">
              <p className="text-xs font-semibold text-on-surface">Payment Preference</p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'upi', label: 'UPI' },
                  { id: 'card', label: 'Card' },
                  { id: 'table', label: fulfillment === 'delivery' ? 'COD' : 'At Table' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                      paymentMethod === opt.id
                        ? 'bg-primary-fixed border-primary text-on-primary-fixed'
                        : 'bg-surface-container-low border-surface-container text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <p role="alert" className="text-xs font-semibold text-error bg-error-container/50 px-3.5 py-2 rounded-lg">
                {error}
              </p>
            )}
          </form>
        ) : items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <p className="font-display text-2xl font-medium text-on-surface">
                Your tray is empty
              </p>
              <p className="text-sm text-on-surface-variant max-w-[240px]">
                Explore our seasonal hearth-fired menu to begin building your tasting order.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBrowseMenu();
              }}
              className="px-6 py-2.5 rounded-full bg-primary text-on-primary text-xs font-semibold hover:bg-primary-container transition-colors"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-3.5">
            {items.map((item) => (
              <div
                key={item.dishId}
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-surface-container-low border border-surface-container/60"
              >
                <div className="min-w-0 flex-1 space-y-0.5">
                  <p className="text-sm font-semibold text-on-surface truncate">{item.name}</p>
                  <p className="text-xs text-on-surface-variant tabular-nums">
                    {formatINR(item.price)}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="flex items-center gap-1.5 bg-surface-container-lowest px-2 py-1 rounded-full shadow-sm border border-surface-container">
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.dishId, -1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="text-on-surface-variant hover:text-primary transition-colors p-0.5"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-bold tabular-nums min-w-[16px] text-center">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.dishId, 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                      className="text-on-surface-variant hover:text-primary transition-colors p-0.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.dishId)}
                    aria-label={`Remove ${item.name}`}
                    className="p-1.5 rounded-full text-on-surface-variant/70 hover:text-error hover:bg-error-container/40 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer Totals / Actions */}
        {step === 'confirmed' ? (
          <div className="p-6 bg-surface-container-low border-t border-surface-container">
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 rounded-full bg-on-surface text-surface text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Done
            </button>
          </div>
        ) : (
          items.length > 0 && (
            <div className="p-5 sm:p-6 bg-surface-container-low space-y-4 border-t border-surface-container">
              <div className="space-y-2 tabular-nums">
                <div className="flex justify-between text-[13px] text-on-surface-variant">
                  <span>Course Subtotal</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[13px] text-on-surface-variant">
                  <span>Hospitality Tax &amp; GST (9%)</span>
                  <span>{formatINR(tax)}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-on-surface pt-2 border-t border-surface-container">
                  <span>Order Total</span>
                  <span>{formatINR(total)}</span>
                </div>
              </div>

              {step === 'cart' ? (
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full flex items-center justify-center gap-2 bg-primary text-on-primary text-sm font-semibold py-3.5 rounded-full hover:bg-primary-container transition-all shadow-md"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  form="checkout-form"
                  className="w-full flex items-center justify-center gap-2 bg-primary text-on-primary text-sm font-semibold py-3.5 rounded-full hover:bg-primary-container transition-all shadow-md tabular-nums"
                >
                  <span>Place Order · {formatINR(total)}</span>
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              )}
            </div>
          )
        )}
      </aside>
    </>
  );
}
