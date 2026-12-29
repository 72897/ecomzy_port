import { configureStore } from "@reduxjs/toolkit";
import { CartSlice } from "./Slices/CartSlice";

export const store = configureStore({
  reducer: {
    cart: CartSlice.reducer,
  },
});

// Keep the cart when the page is reloaded
store.subscribe(() => {
  localStorage.setItem("cart", JSON.stringify(store.getState().cart));
});
