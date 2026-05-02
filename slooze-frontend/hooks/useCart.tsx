'use client';

import { createContext, useContext, useState } from 'react';

type CartItem = {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
};

interface CartContextType {
  restaurantId: string | null;
  items: CartItem[];
  addItem: (item: CartItem, resId: string) => void;
  removeItem: (menuItemId: string) => void;
  clearCart: () => void;
  total: number;
}

const CartContext = createContext<CartContextType>({
  restaurantId: null,
  items: [],
  addItem: () => {},
  removeItem: () => {},
  clearCart: () => {},
  total: 0,
});

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [restaurantId, setRestaurantId] = useState<string | null>(null);
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (item: CartItem, resId: string) => {
    if (restaurantId !== resId) {
      // clear cart if adding from a different restaurant
      setRestaurantId(resId);
      setItems([item]);
      return;
    }

    setItems((prev) => {
      const existing = prev.find((i) => i.menuItemId === item.menuItemId);
      if (existing) {
        return prev.map((i) =>
          i.menuItemId === item.menuItemId
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      }
      return [...prev, item];
    });
  };

  const removeItem = (menuItemId: string) => {
    setItems((prev) => prev.filter((i) => i.menuItemId !== menuItemId));
    if (items.length === 1) setRestaurantId(null);
  };

  const clearCart = () => {
    setItems([]);
    setRestaurantId(null);
  };

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ restaurantId, items, addItem, removeItem, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
