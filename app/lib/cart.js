"use client";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";

const CartContext = createContext(null);

function formatINR(n) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(n || 0);
}

// --- helpers
const key = "cart:v1";

function load() {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : { items: [], open: false };
  } catch {
    return { items: [], open: false };
  }
}

function save(state) {
  try {
    localStorage.setItem(
      key,
      JSON.stringify({ items: state.items, open: false })
    );
  } catch {}
}

function subtotal(items) {
  return items.reduce((sum, it) => sum + it.priceNum * it.qty, 0);
}

// --- reducer
function reducer(state, action) {
  switch (action.type) {
    case "INIT": {
      return { ...state, ...action.payload };
    }
    case "OPEN":
      return { ...state, open: true };
    case "CLOSE":
      return { ...state, open: false };
    case "ADD": {
      const { id, name, priceNum, img } = action.payload;
      const idx = state.items.findIndex((i) => i.id === id);
      const items =
        idx >= 0
          ? state.items.map((i, k) =>
              k === idx ? { ...i, qty: i.qty + 1 } : i
            )
          : [...state.items, { id, name, priceNum, img, qty: 1 }];
      const next = { ...state, items, open: true };
      save(next);
      return next;
    }
    case "INC": {
      const items = state.items.map((i) =>
        i.id === action.id ? { ...i, qty: i.qty + 1 } : i
      );
      const next = { ...state, items };
      save(next);
      return next;
    }
    case "DEC": {
      const items = state.items
        .map((i) =>
          i.id === action.id ? { ...i, qty: Math.max(1, i.qty - 1) } : i
        )
        .filter((i) => i.qty > 0);
      const next = { ...state, items };
      save(next);
      return next;
    }
    case "REMOVE": {
      const items = state.items.filter((i) => i.id !== action.id);
      const next = { ...state, items };
      save(next);
      return next;
    }
    case "CLEAR": {
      const next = { ...state, items: [] };
      save(next);
      return next;
    }
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { items: [], open: false });

  // hydrate from localStorage
  useEffect(() => {
    const s = load();
    dispatch({ type: "INIT", payload: s });
  }, []);

  const api = useMemo(() => {
    const itemsCount = state.items.reduce((n, i) => n + i.qty, 0);
    const amount = subtotal(state.items);
    return {
      ...state,
      itemsCount,
      amount,
      amountFormatted: formatINR(amount),
      addItem: (p) => dispatch({ type: "ADD", payload: p }),
      inc: (id) => dispatch({ type: "INC", id }),
      dec: (id) => dispatch({ type: "DEC", id }),
      remove: (id) => dispatch({ type: "REMOVE", id }),
      clear: () => dispatch({ type: "CLEAR" }),
      openCart: () => dispatch({ type: "OPEN" }),
      closeCart: () => dispatch({ type: "CLOSE" }),
    };
  }, [state]);

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within <CartProvider>");
  return ctx;
}
