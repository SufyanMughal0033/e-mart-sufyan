import { createContext, useContext, useEffect, useMemo, useReducer } from "react";

const CartContext = createContext();

function loadInitial() {
  try {
    const stored = window.localStorage.getItem("emart-cart");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function reducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const { product, size, color, qty } = action.payload;
      const key = `${product.id}-${size}-${color}`;
      const existing = state.find((i) => i.key === key);
      if (existing) {
        return state.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      }
      return [
        ...state,
        { key, id: product.id, name: product.name, image: product.image, price: product.price, size, color, qty },
      ];
    }
    case "REMOVE":
      return state.filter((i) => i.key !== action.payload);
    case "UPDATE_QTY":
      return state.map((i) => (i.key === action.payload.key ? { ...i, qty: Math.max(1, action.payload.qty) } : i));
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, loadInitial);

  useEffect(() => {
    window.localStorage.setItem("emart-cart", JSON.stringify(items));
  }, [items]);

  const addToCart = (product, { size, color, qty = 1 } = {}) =>
    dispatch({ type: "ADD", payload: { product, size: size || product.sizes?.[0], color: color || product.colors?.[0], qty } });
  const removeFromCart = (key) => dispatch({ type: "REMOVE", payload: key });
  const updateQty = (key, qty) => dispatch({ type: "UPDATE_QTY", payload: { key, qty } });
  const clearCart = () => dispatch({ type: "CLEAR" });

  const subtotal = useMemo(() => items.reduce((sum, i) => sum + i.price * i.qty, 0), [items]);
  const count = useMemo(() => items.reduce((sum, i) => sum + i.qty, 0), [items]);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQty, clearCart, subtotal, count }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
