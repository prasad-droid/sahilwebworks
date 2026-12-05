import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';

const STORAGE_KEY = 'infynext-cart-v1';

const CartContext = createContext(null);

function readStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Cart state shared by the Navbar, Featured Product and Cart Drawer.
 * Items are persisted to localStorage so the basket survives a refresh.
 */
export function CartProvider({ children }) {
  const [items, setItems] = useState(readStored);
  const [isOpen, setIsOpen] = useState(false);
  // Small transient message used for accessible "added to cart" feedback.
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable — cart still works for the session */
    }
  }, [items]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((product, quantity = 1) => {
    if (!product) return;
    setItems((prev) => {
      const index = prev.findIndex((line) => line.id === product.id);
      if (index > -1) {
        const next = [...prev];
        const qty = Math.min(99, next[index].quantity + quantity);
        next[index] = { ...next[index], quantity: qty };
        return next;
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          image: product.image,
          imageAlt: product.imageAlt,
          price: product.price ?? null,
          comparePrice: product.comparePrice ?? null,
          currency: product.currency || '₹',
          quantity: Math.min(99, Math.max(1, quantity)),
        },
      ];
    });
    setNotice(`${product.name} added to your cart.`);
  }, []);

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((line) => line.id !== id));
  }, []);

  const setQuantity = useCallback((id, quantity) => {
    setItems((prev) =>
      prev
        .map((line) =>
          line.id === id ? { ...line, quantity: Math.min(99, Math.max(0, quantity)) } : line
        )
        .filter((line) => line.quantity > 0)
    );
  }, []);

  const increment = useCallback(
    (id) => setItems((prev) => prev.map((l) => (l.id === id ? { ...l, quantity: Math.min(99, l.quantity + 1) } : l))),
    []
  );

  const decrement = useCallback(
    (id) =>
      setItems((prev) =>
        prev
          .map((l) => (l.id === id ? { ...l, quantity: l.quantity - 1 } : l))
          .filter((l) => l.quantity > 0)
      ),
    []
  );

  const clearCart = useCallback(() => setItems([]), []);

  const totalCount = useMemo(() => items.reduce((sum, line) => sum + line.quantity, 0), [items]);

  /** null when any cart line has no verified price yet. */
  const subtotal = useMemo(() => {
    if (items.length === 0) return 0;
    if (items.some((line) => line.price === null || line.price === undefined)) return null;
    return items.reduce((sum, line) => sum + line.price * line.quantity, 0);
  }, [items]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(null), 2600);
    return () => clearTimeout(timer);
  }, [notice]);

  const value = useMemo(
    () => ({
      items,
      isOpen,
      notice,
      totalCount,
      subtotal,
      openCart,
      closeCart,
      toggleCart: () => setIsOpen((v) => !v),
      addItem,
      removeItem,
      setQuantity,
      increment,
      decrement,
      clearCart,
    }),
    [
      items,
      isOpen,
      notice,
      totalCount,
      subtotal,
      openCart,
      closeCart,
      addItem,
      removeItem,
      setQuantity,
      increment,
      decrement,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}

export default CartContext;
