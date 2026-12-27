import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { formatINR, type Product } from "../data/products";

export interface CartItem {
  product: Product;
  qty: number;
}

interface Props {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
}

export default function CartDrawer({ open, items, onClose, onUpdateQty, onRemove, onCheckout }: Props) {
  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`fade-layer absolute inset-0 bg-black/60 backdrop-blur-[2px] ${open ? "opacity-100" : "opacity-0"}`}
      />
      {/* Panel */}
      <aside
        className={`drawer-panel absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[#f5f1e8] shadow-2xl ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between border-b border-[#d9d2c2] px-6 py-5">
          <h2 className="font-display text-xl text-[#141a14]">
            Your Cart <span className="text-sm text-[#141a14]/50">({count})</span>
          </h2>
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center border border-[#141a14]/20 text-[#141a14] hover:bg-[#141a14] hover:text-[#f5f1e8]"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <ShoppingBag className="h-10 w-10 text-[#141a14]/25" strokeWidth={1.25} />
            <p className="mt-4 font-display text-2xl text-[#141a14]">Your cart is empty.</p>
            <p className="mt-2 text-sm text-[#141a14]/60">
              Add some guppies, a few mollies, or fish food from the farm.
            </p>
            <button
              onClick={onClose}
              className="mt-6 bg-[#141a14] px-6 py-3 text-[12px] font-semibold tracking-[0.14em] text-[#f5f1e8] uppercase hover:bg-[#2e3a2e]"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <ul className="thin-scroll flex-1 divide-y divide-[#d9d2c2] overflow-y-auto px-6">
              {items.map(({ product, qty }) => (
                <li key={product.id} className="flex gap-4 py-5">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    className="h-20 w-20 shrink-0 object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-semibold tracking-[0.2em] text-[#b87333] uppercase">
                          {product.category}
                        </p>
                        <h3 className="font-display text-base leading-tight text-[#141a14]">{product.name}</h3>
                      </div>
                      <button
                        onClick={() => onRemove(product.id)}
                        className="text-[#141a14]/40 hover:text-red-700"
                        aria-label={`Remove ${product.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center border border-[#141a14]/20">
                        <button
                          onClick={() => onUpdateQty(product.id, qty - 1)}
                          className="flex h-8 w-8 items-center justify-center hover:bg-[#ede6d6]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold">{qty}</span>
                        <button
                          onClick={() => onUpdateQty(product.id, qty + 1)}
                          className="flex h-8 w-8 items-center justify-center hover:bg-[#ede6d6]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-[#141a14]">{formatINR(product.price * qty)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-[#d9d2c2] bg-white px-6 py-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#141a14]/60">Subtotal</span>
                <span className="text-lg font-semibold text-[#141a14]">{formatINR(subtotal)}</span>
              </div>
              <p className="mt-1 text-xs text-[#141a14]/50">
                Delivery calculated at checkout · Free delivery above {formatINR(2000)}
              </p>
              <button
                onClick={onCheckout}
                className="mt-4 flex w-full items-center justify-center gap-2 bg-[#141a14] py-4 text-[13px] font-semibold tracking-[0.14em] text-[#f5f1e8] uppercase transition-colors hover:bg-[#2e3a2e]"
              >
                Proceed to Checkout <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={onClose}
                className="mt-2 w-full py-2 text-center text-[12px] font-medium tracking-[0.12em] text-[#141a14]/60 uppercase hover:text-[#141a14]"
              >
                Continue shopping
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
