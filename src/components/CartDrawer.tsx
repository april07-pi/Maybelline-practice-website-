import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import type { Product, ProductShade } from '../data/catalog';

export interface BagItem {
  key: string;
  product: Product;
  shade: ProductShade;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, quantity: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
}

const FREE_SHIPPING_THRESHOLD = 35;

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');
  const [formError, setFormError] = useState('');
  const [orderNumber, setOrderNumber] = useState('');
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open && items.length > 0 && step === 'confirmed') {
      setStep('bag');
    }
  }, [open, items.length, step]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingCost = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 5.5;
  const total = subtotal + shippingCost;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handlePlaceOrder = (event: FormEvent) => {
    event.preventDefault();
    if (!customerName.trim() || !customerEmail.trim() || !shippingAddress.trim() || !postalCode.trim()) {
      setFormError('Please complete all recipient and delivery fields before placing your order.');
      return;
    }
    setFormError('');
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setOrderNumber(`MB-${randomNum}`);
    setConfirmedTotal(total);
    onClearBag();
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-zinc-200 bg-[#FAFAFA] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
          <div>
            <h2 className="font-display text-xl font-normal text-[#111113]">
              {step === 'bag' && 'Shopping Bag'}
              {step === 'checkout' && 'Express Checkout'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
            {step === 'bag' && (
              <p className="text-xs text-zinc-500">
                <span className="tabular-nums">
                  {items.reduce((acc, item) => acc + item.quantity, 0)}
                </span>{' '}
                items selected
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-zinc-200 bg-white text-[#111113] transition-colors hover:border-[#111113]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        {step !== 'confirmed' && (
          <div className="border-b border-zinc-200 bg-[#F4F2EF] px-6 py-3">
            <p className="text-xs text-zinc-700">
              {remainingForFreeShipping === 0 && subtotal > 0 ? (
                <span>Complimentary New York express delivery unlocked.</span>
              ) : (
                <span>
                  Add{' '}
                  <strong className="font-mono font-semibold text-[#111113] tabular-nums">
                    ${remainingForFreeShipping.toFixed(2)}
                  </strong>{' '}
                  for complimentary shipping (${FREE_SHIPPING_THRESHOLD}.00 threshold)
                </span>
              )}
            </p>
            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-zinc-300">
              <div
                className="h-full bg-[#C8102E] transition-all duration-200"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#111113]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-2xl text-[#111113]">
                Order #{orderNumber} Confirmed
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Preparing shipment for <strong>{customerName}</strong> to {shippingAddress} (
                {postalCode}). Receipt sent to {customerEmail}.
              </p>

              <div className="mt-6 rounded-sm border border-zinc-200 bg-white p-4 text-left text-xs">
                <div className="flex items-center justify-between py-1">
                  <span className="text-zinc-500">Payment Mode</span>
                  <span className="font-medium text-[#111113]">
                    {paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card Express'}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-zinc-100 py-2">
                  <span className="text-zinc-500">Total Charged</span>
                  <span className="font-mono font-semibold text-[#111113] tabular-nums">
                    ${confirmedTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setStep('bag');
                  onClose();
                }}
                className="mt-8 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#111113] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C8102E]"
              >
                Return to Storefront
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-2xl text-[#111113]">Your bag is empty</p>
              <p className="mt-2 text-sm text-zinc-500">
                Explore the flagship collection or calibrate a matched trio in Shade Studio.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#111113] px-5 py-2 text-xs font-semibold text-white hover:bg-[#C8102E]"
              >
                Browse Formulations
              </button>
            </div>
          ) : step === 'bag' ? (
            <div className="divide-y divide-zinc-200">
              {items.map((item) => (
                <div key={item.key} className="flex gap-4 py-4">
                  <div
                    className="h-14 w-14 shrink-0 rounded-sm border border-black/10"
                    style={{ backgroundColor: item.shade.hex }}
                    aria-hidden="true"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-[#111113]">{item.product.name}</p>
                        <p className="mt-0.5 text-xs text-zinc-500">
                          <span className="font-mono tabular-nums">#{item.shade.code}</span>{' '}
                          {item.shade.name}
                        </p>
                      </div>
                      <span className="font-mono text-sm font-medium text-[#111113] tabular-nums">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex h-8 items-center rounded border border-zinc-200 bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.product.name}`}
                          className="flex h-full w-8 items-center justify-center text-zinc-600 hover:text-[#111113]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center font-mono text-xs font-medium text-[#111113] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.product.name}`}
                          className="flex h-full w-8 items-center justify-center text-zinc-600 hover:text-[#111113]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.product.name} from bag`}
                        className="inline-flex h-8 items-center gap-1 text-xs text-zinc-500 transition-colors hover:text-[#C8102E]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <form id="express-checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              {formError && (
                <p
                  role="alert"
                  className="rounded border border-[#C8102E]/30 bg-[#C8102E]/5 px-3 py-2 text-xs text-[#C8102E]"
                >
                  {formError}
                </p>
              )}

              <div>
                <label htmlFor="checkout-name" className="block text-xs font-medium text-zinc-700">
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Elena Rostova"
                  className="mt-1.5 h-11 w-full rounded-md border border-zinc-300 bg-white px-3 text-sm text-[#111113] focus:border-[#111113] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-email" className="block text-xs font-medium text-zinc-700">
                  Email for Receipt
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="elena@example.com"
                  className="mt-1.5 h-11 w-full rounded-md border border-zinc-300 bg-white px-3 text-sm text-[#111113] focus:border-[#111113] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-medium text-zinc-700"
                >
                  Delivery Street Address
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="142 Mercer St, Apt 4B, New York"
                  className="mt-1.5 h-11 w-full rounded-md border border-zinc-300 bg-white px-3 text-sm text-[#111113] focus:border-[#111113] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-postal" className="block text-xs font-medium text-zinc-700">
                  Postal Code
                </label>
                <input
                  id="checkout-postal"
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="10012"
                  className="mt-1.5 h-11 w-full rounded-md border border-zinc-300 bg-white px-3 text-sm text-[#111113] focus:border-[#111113] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-zinc-700">Payment Preference</span>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    aria-pressed={paymentMethod === 'card'}
                    className={`min-h-[42px] rounded border px-3 text-xs font-semibold transition-colors ${
                      paymentMethod === 'card'
                        ? 'border-[#111113] bg-[#111113] text-white'
                        : 'border-zinc-300 bg-white text-zinc-700'
                    }`}
                  >
                    Express Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    aria-pressed={paymentMethod === 'cod'}
                    className={`min-h-[42px] rounded border px-3 text-xs font-semibold transition-colors ${
                      paymentMethod === 'cod'
                        ? 'border-[#111113] bg-[#111113] text-white'
                        : 'border-zinc-300 bg-white text-zinc-700'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="border-t border-zinc-200 bg-white px-6 py-5">
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-zinc-600">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-zinc-600">
                <span>Shipping</span>
                <span className="font-mono tabular-nums">
                  {shippingCost === 0 ? 'Complimentary' : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-zinc-100 pt-2 text-sm font-semibold text-[#111113]">
                <span>Total</span>
                <span className="font-mono tabular-nums">${total.toFixed(2)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#C8102E] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A00B23]"
              >
                Proceed to Checkout
              </button>
            ) : (
              <div className="mt-4 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-[#111113] hover:border-[#111113]"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="express-checkout-form"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-md bg-[#C8102E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A00B23]"
                >
                  Confirm Order (${total.toFixed(2)})
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
