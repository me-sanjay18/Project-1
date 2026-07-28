import { createContext, useContext, useReducer } from "react";

const CartContext = createContext();

function cartReducer(state, action) {
  if (action.type === "ADD") {
    const productInCart = state.find(
      (item) => item.id === action.product.id
    );

    if (productInCart) {
      return state.map((item) =>
        item.id === action.product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...state, { ...action.product, quantity: 1 }];
  }

  if (action.type === "REMOVE") {
    return state.filter((item) => item.id !== action.id);
  }

  if (action.type === "UPDATE") {
    return state.map((item) =>
      item.id === action.id
        ? { ...item, quantity: action.quantity }
        : item
    );
  }

  return state;
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
