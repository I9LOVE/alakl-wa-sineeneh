"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { products, type Product } from "./catalog";


type SavedItem = {
  productId: string;
  quantity: number;
};


export type OrderItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
};

type CartContextValue = {
  cart: OrderItem[];
  cartCount: number;
  cartTotal: number;
  updateQuantity: (product: Product, amount: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "alakl-wa-sineeneh-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [savedItems, setSavedItems] = useState<SavedItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Runs once, when the page opens: load the saved cart from the phone.
  useEffect(() => {
    try {
      const savedText = localStorage.getItem(STORAGE_KEY);

      if (savedText) {
        const parsed: unknown = JSON.parse(savedText);

        if (Array.isArray(parsed)) {
          const cleanedItems: SavedItem[] = [];

          for (const item of parsed) {
            // Skip anything that is not a proper item
            if (!item || typeof item.productId !== "string") continue;
            if (!Number.isInteger(item.quantity) || item.quantity <= 0) continue;

            // Look for this dish in the menu
            const dish = products.find((p) => p.id === item.productId);

            if (dish === undefined) {
              // this dish is no longer on the menu, so skip it
              continue;
            }
           
            // The dish exists, so keep only its ID and quantity
            cleanedItems.push({
              productId: item.productId,
              quantity: item.quantity,
            });
          }

          

          setSavedItems(cleanedItems);
        }
      }
    } catch (error) {
      console.error("Failed to load cart:", error);
    }

    setIsLoaded(true);
  }, []);

  // Save the cart on the phone every time it changes.
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedItems));
    } catch (error) {
      console.error("Failed to save cart:", error);
    }
  }, [savedItems, isLoaded]);

  // Add or remove a dish. amount = 1 adds one, amount = -1 removes one.
  function updateQuantity(product: Product, amount: number) {
    setSavedItems((oldItems) => {
      const newItems: SavedItem[] = [];
      let wasAlreadyInCart = false;

      for (const item of oldItems) {
        if (item.productId === product.id) {
          wasAlreadyInCart = true;
          const newQuantity = item.quantity + amount;

          // Only keep it if there is at least 1 left
          if (newQuantity > 0) {
            newItems.push({ productId: item.productId, quantity: newQuantity });
          }
        } else {
          // A different dish, keep it as it is
          newItems.push(item);
        }
      }

      // Not in the cart yet, and we are adding it
      if (wasAlreadyInCart === false && amount > 0) {
        newItems.push({ productId: product.id, quantity: amount });
      }

      return newItems;
    });
  }

  // Empty the cart
  function clearCart() {
    setSavedItems([]);
  }

  // Build the list the rest of the website uses,
  // with the name and price taken from the menu right now.
  const cart: OrderItem[] = [];
  for (const item of savedItems) {
    const dish = products.find((p) => p.id === item.productId);

    if (dish === undefined) {
      continue;
    }

    cart.push({
      productId: dish.id,
      name: dish.name,
      price: dish.price,
      quantity: item.quantity,
    });
  }

  // Count all the items
  let cartCount = 0;
  for (const item of cart) {
    cartCount = cartCount + item.quantity;
  }

  // Add up the total price
  let cartTotal = 0;
  for (const item of cart) {
    cartTotal = cartTotal + item.price * item.quantity;
  }

  const value: CartContextValue = {
    cart: cart,
    cartCount: cartCount,
    cartTotal: cartTotal,
    updateQuantity: updateQuantity,
    clearCart: clearCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}


export function useCart() {
  const context = useContext(CartContext);

  if (context === null) {
    throw new Error("useCart must be used inside a CartProvider");
  }

  return context;
}
