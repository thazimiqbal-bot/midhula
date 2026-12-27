import { useEffect, useMemo, useState } from "react";
import { X, MessageCircle, CheckCircle2, Truck } from "lucide-react";
import { formatINR } from "../data/products";
import type { CartItem } from "./CartDrawer";

interface Props {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onPlaced: () => void;
}

const FREE_ABOVE = 2000;
const DELIVERY_FEE = 150;

export default function CheckoutModal({ open, items, onClose, onPlaced }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [orderId, setOrderId] = useState<string | null>(null);

  const subtotal = useMemo(() => items.reduce((s, i) => s + i.product.price * i.qty, 0), [items]);
  const delivery = subtotal === 0 ? 0 : subtotal >= FREE_ABOVE ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;

  useEffect(() => {
    if (!open) {
      setOrderId(null);
      setError("");
    }
  }, [open]);

  if (!open) return null;

  const placeRequest = () => {
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError("Please fill in your name, phone number and delivery address.");
      return;
    }
    if (!/^[+\d][\d\s-]{7,}$/.test(phone.trim())) {
      setError("Please enter a valid phone number.");
      return;
    }
    const id = "MFH-" + Date.now().toString(36).toUpperCase().slice(-6);
    setOrderId(id);
    setError("");
  };

  const whatsappText = encodeURIComponent(
    `Hello Midhula Farm Hut, I just placed an order request (${orderId ?? ""}).\n\n` +
      items.map((i) => `• ${i.product.name} × ${i.qty} — ${formatINR(i.product.price * i.qty)}`).join("\n") +
      `\n\nSubtotal: ${formatINR(subtotal)}\nDelivery: ${delivery === 0 ? "Free" : formatINR(delivery)}\nTotal: ${formatINR(total)}\n\nName: ${name}\nPhone: ${phone}\nAddress: ${address}${notes ? `\nNotes: ${notes}` : ""}`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label="Checkout">
      <div onClick={onClose} className="absolute inset-0 bg-black/65 backdrop-blur-[2px]" />
      <div className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto bg-[#f5f1e8] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#d9d2c2] bg-[#f5f1e8] px-6 py-5">
          <h2 className="font-display text-xl text-[#141a14]">Checkout</h2>
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center border border-[#141a14]/20 text-[#141a14] hover:bg-[#141a14] hover:text-[#f5f1e8]"
            aria-label="Close checkout"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {orderId ? (
          /* ---- Order request placed (no payment taken) ---- */
          <div className="px-6 py-10 text-center sm:px-10">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#2e3a2e]" strokeWidth={1.25} />
            <h3 className="mt-4 font-display text-3xl font-light text-[#141a14]">Request received.</h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#141a14]/65">
              Your order request <strong className="text-[#141a14]">{orderId}</strong> has been noted.
              <strong className="text-[#141a14]"> No payment has been taken.</strong> We will confirm
              availability, delivery and payment options with you personally on WhatsApp.
            </p>
            <div className="mx-auto mt-6 max-w-md border border-[#d9d2c2] bg-white p-5 text-left">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#141a14]/50 uppercase">Order summary</p>
              <ul className="mt-3 space-y-1.5 text-sm">
                {items.map((i) => (
                  <li key={i.product.id} className="flex justify-between gap-3">
                    <span className="text-[#141a14]/75">{i.product.name} × {i.qty}</span>
                    <span className="font-medium">{formatINR(i.product.price * i.qty)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex justify-between border-t border-[#ede6d6] pt-3 text-sm">
                <span className="text-[#141a14]/60">Delivery</span>
                <span>{delivery === 0 ? "Free" : formatINR(delivery)}</span>
              </div>
              <div className="flex justify-between text-base font-semibold">
                <span>Total</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={`https://wa.me/918129120437?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] px-6 py-3.5 text-[13px] font-semibold tracking-[0.12em] text-[#0b2e1a] uppercase hover:bg-[#1eb856]"
              >
                <MessageCircle className="h-4 w-4" /> Confirm on WhatsApp
              </a>
              <button
                onClick={() => {
                  onPlaced();
                  onClose();
                }}
                className="border border-[#141a14]/30 px-6 py-3.5 text-[13px] font-semibold tracking-[0.12em] text-[#141a14] uppercase hover:bg-[#141a14] hover:text-[#f5f1e8]"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* ---- Checkout form ---- */
          <div className="grid gap-0 md:grid-cols-5">
            <form
              className="space-y-4 px-6 py-6 md:col-span-3"
              onSubmit={(e) => {
                e.preventDefault();
                placeRequest();
              }}
            >
              <div>
                <label htmlFor="co-name" className="mb-1.5 block text-[12px] font-semibold tracking-[0.12em] text-[#141a14] uppercase">
                  Full name *
                </label>
                <input
                  id="co-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-[#141a14]/25 bg-white px-3.5 py-3 text-sm focus:border-[#141a14] focus:outline-none"
                  placeholder="Your name"
                  autoComplete="name"
                />
              </div>
              <div>
                <label htmlFor="co-phone" className="mb-1.5 block text-[12px] font-semibold tracking-[0.12em] text-[#141a14] uppercase">
                  Phone / WhatsApp *
                </label>
                <input
                  id="co-phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border border-[#141a14]/25 bg-white px-3.5 py-3 text-sm focus:border-[#141a14] focus:outline-none"
                  placeholder="+91 …"
                  autoComplete="tel"
                />
              </div>
              <div>
                <label htmlFor="co-address" className="mb-1.5 block text-[12px] font-semibold tracking-[0.12em] text-[#141a14] uppercase">
                  Delivery address *
                </label>
                <textarea
                  id="co-address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={3}
                  className="w-full border border-[#141a14]/25 bg-white px-3.5 py-3 text-sm focus:border-[#141a14] focus:outline-none"
                  placeholder="House / street, town, PIN code"
                  autoComplete="street-address"
                />
              </div>
              <div>
                <label htmlFor="co-notes" className="mb-1.5 block text-[12px] font-semibold tracking-[0.12em] text-[#141a14] uppercase">
                  Notes (optional)
                </label>
                <input
                  id="co-notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full border border-[#141a14]/25 bg-white px-3.5 py-3 text-sm focus:border-[#141a14] focus:outline-none"
                  placeholder="Pond size, preferred delivery time…"
                />
              </div>
              {error && (
                <p className="border border-red-300 bg-red-50 px-3.5 py-2.5 text-sm text-red-800" role="alert">
                  {error}
                </p>
              )}
              <button
                type="submit"
                className="w-full bg-[#141a14] py-4 text-[13px] font-semibold tracking-[0.14em] text-[#f5f1e8] uppercase transition-colors hover:bg-[#2e3a2e]"
              >
                Place Order Request · {formatINR(total)}
              </button>
              <p className="text-center text-xs leading-relaxed text-[#141a14]/50">
                This sends a request, not a payment. We confirm everything with you before dispatch.
              </p>
            </form>

            {/* Summary */}
            <aside className="border-t border-[#d9d2c2] bg-white px-6 py-6 md:col-span-2 md:border-l md:border-t-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#141a14]/50 uppercase">Order summary</p>
              <ul className="mt-4 space-y-3">
                {items.map((i) => (
                  <li key={i.product.id} className="flex gap-3">
                    <img src={i.product.image} alt="" className="h-12 w-12 shrink-0 object-cover" />
                    <div className="flex-1 text-sm">
                      <p className="font-medium leading-tight text-[#141a14]">{i.product.name}</p>
                      <p className="text-xs text-[#141a14]/50">Qty {i.qty}</p>
                    </div>
                    <p className="text-sm font-medium">{formatINR(i.product.price * i.qty)}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-5 space-y-1.5 border-t border-[#ede6d6] pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#141a14]/60">Subtotal</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="flex items-center gap-1.5 text-[#141a14]/60">
                    <Truck className="h-3.5 w-3.5" /> Delivery
                  </span>
                  <span>{delivery === 0 ? "Free" : formatINR(delivery)}</span>
                </div>
                {delivery > 0 && (
                  <p className="text-xs text-[#b87333]">Add {formatINR(FREE_ABOVE - subtotal)} more for free delivery</p>
                )}
                <div className="flex justify-between border-t border-[#ede6d6] pt-3 text-base font-semibold">
                  <span>Total</span>
                  <span>{formatINR(total)}</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
