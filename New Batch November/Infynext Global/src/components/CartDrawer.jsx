import { useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { business, waLink } from '../data/content.js';
import '../styles/CartDrawer.css';

export default function CartDrawer() {
  const {
    items,
    isOpen,
    notice,
    totalCount,
    subtotal,
    closeCart,
    removeItem,
    increment,
    decrement,
    clearCart,
  } = useCart();

  const panelRef = useRef(null);
  const closeRef = useRef(null);

  // Locks the page behind the drawer.
  useEffect(() => {
    document.body.classList.toggle('no-scroll', isOpen);
    return () => document.body.classList.remove('no-scroll');
  }, [isOpen]);

  // ESC closes, and focus moves into the drawer when it opens.
  useEffect(() => {
    if (!isOpen) return undefined;

    const onKey = (event) => {
      if (event.key === 'Escape') closeCart();
      if (event.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKey);
    const timer = setTimeout(() => closeRef.current?.focus(), 60);
    return () => {
      document.removeEventListener('keydown', onKey);
      clearTimeout(timer);
    };
  }, [isOpen, closeCart]);

  const subtotalLabel =
    subtotal === null
      ? 'Price on request'
      : items.length > 0
        ? `₹${subtotal.toLocaleString('en-IN')}`
        : '₹0';

  const orderMessage = [
    `Hello ${business.name}, I would like to place an order for:`,
    '',
    ...items.map((line) => `• ${line.name} × ${line.quantity}`),
    '',
    subtotal === null
      ? 'Please share the price and ordering details.'
      : `Estimated subtotal: ₹${subtotal.toLocaleString('en-IN')} (please confirm)`,
  ].join('\n');

  return (
    <>
      <div
        className={`cart-overlay ${isOpen ? 'is-open' : ''}`}
        onClick={closeCart}
        aria-hidden="true"
      />

      <aside
        ref={panelRef}
        className={`cart ${isOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        aria-hidden={!isOpen}
      >
        <header className="cart__head">
          <div>
            <h2>Your Cart</h2>
            <span>
              {totalCount} item{totalCount === 1 ? '' : 's'}
            </span>
          </div>
          <button
            type="button"
            ref={closeRef}
            className="cart__close"
            onClick={closeCart}
            aria-label="Close cart"
            tabIndex={isOpen ? 0 : -1}
          >
            <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6 6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </header>

        <div className="cart__body">
          {items.length === 0 ? (
            <div className="cart__empty">
              <span className="cart__empty-icon" aria-hidden="true">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M6.5 8h11l-.9 10.2a2 2 0 0 1-2 1.8H9.4a2 2 0 0 1-2-1.8L6.5 8Z" strokeLinejoin="round" />
                  <path d="M9.2 8V6.6a2.8 2.8 0 0 1 5.6 0V8" strokeLinecap="round" />
                </svg>
              </span>
              <h3>Your cart is empty</h3>
              <p>Add Kitty-fy Cat Litter and it will appear right here.</p>
            </div>
          ) : (
            <ul className="cart__items">
              {items.map((line) => (
                <li className="cart__item" key={line.id}>
                  <div className="cart__thumb">
                    <img src={line.image} alt={line.imageAlt || line.name} width="76" height="90" loading="lazy" />
                  </div>

                  <div className="cart__detail">
                    <div className="cart__detail-top">
                      <strong>{line.name}</strong>
                      <button
                        type="button"
                        className="cart__remove"
                        onClick={() => removeItem(line.id)}
                        aria-label={`Remove ${line.name} from cart`}
                        tabIndex={isOpen ? 0 : -1}
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
                          <path
                            d="M5 7h14M10 7V5.6A1.6 1.6 0 0 1 11.6 4h.8A1.6 1.6 0 0 1 14 5.6V7m3 0-.7 11.2A1.9 1.9 0 0 1 14.4 20H9.6a1.9 1.9 0 0 1-1.9-1.8L7 7"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </div>

                    <span className="cart__price">
                      {line.price === null || line.price === undefined
                        ? 'Price on request'
                        : `${line.currency}${(line.price * line.quantity).toLocaleString('en-IN')}`}
                    </span>

                    <div className="cart__controls">
                      <div className="cart__qty" role="group" aria-label={`Quantity for ${line.name}`}>
                        <button
                          type="button"
                          onClick={() => decrement(line.id)}
                          aria-label="Decrease quantity"
                          tabIndex={isOpen ? 0 : -1}
                        >
                          −
                        </button>
                        <span aria-live="polite">{line.quantity}</span>
                        <button
                          type="button"
                          onClick={() => increment(line.id)}
                          aria-label="Increase quantity"
                          tabIndex={isOpen ? 0 : -1}
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        className="cart__remove-text"
                        onClick={() => removeItem(line.id)}
                        tabIndex={isOpen ? 0 : -1}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <footer className="cart__foot">
          <div className="cart__summary">
            <span>Subtotal</span>
            <strong className={subtotal === null ? 'cart__summary-request' : ''}>
              {subtotalLabel}
            </strong>
          </div>

          <p className="cart__summary-note">
            {subtotal === null
              ? 'No verified price is published yet, so the total is confirmed with us directly.'
              : 'Shipping and final charges are confirmed with us before payment.'}
          </p>

          <div className="cart__foot-actions">
            <a
              className="btn btn--whatsapp btn--block"
              href={waLink(orderMessage)}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isOpen ? 0 : -1}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.9.53 3.68 1.45 5.2L2 22.2l5.3-1.6a9.8 9.8 0 0 0 4.74 1.22c5.44 0 9.84-4.4 9.84-9.84S17.48 2 12.04 2Zm5.7 13.9c-.24.68-1.4 1.32-1.93 1.36-.5.05-.96.23-3.24-.68-2.72-1.07-4.44-3.84-4.58-4.02-.13-.18-1.1-1.46-1.1-2.78 0-1.32.7-1.97.94-2.24.25-.27.54-.34.72-.34l.52.01c.17 0 .4-.06.62.47.24.57.8 1.98.87 2.12.07.14.11.3.02.48-.09.18-.13.3-.27.46l-.4.47c-.13.13-.27.28-.12.54.15.27.66 1.08 1.41 1.75.97.86 1.78 1.13 2.04 1.26.26.14.41.11.56-.07.15-.18.64-.75.81-1 .17-.27.35-.22.58-.13.24.09 1.5.71 1.76.84.26.13.43.2.5.31.06.11.06.64-.18 1.32Z" />
              </svg>
              Order on WhatsApp
            </a>

            <button
              type="button"
              className="btn btn--dark btn--block"
              disabled={items.length === 0}
              title="Checkout will be enabled once a payment gateway is connected"
              tabIndex={isOpen ? 0 : -1}
            >
              Proceed to Checkout
            </button>
          </div>

          <p className="cart__integration-note">
            Checkout &amp; payment are integration-ready. Connect a payment gateway or
            e-commerce backend to activate them — until then, please place your order on WhatsApp.
          </p>

          {items.length > 0 && (
            <button
              type="button"
              className="cart__clear"
              onClick={clearCart}
              tabIndex={isOpen ? 0 : -1}
            >
              Empty cart
            </button>
          )}
        </footer>
      </aside>

      <div
        className={`cart__toast ${notice ? 'is-visible' : ''} ${
          isOpen ? 'cart__toast--clear-of-cart' : ''
        }`}
        role="status"
        aria-live="polite"
      >
        {notice}
      </div>
    </>
  );
}
