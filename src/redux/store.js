import { configureStore } from "@reduxjs/toolkit";
import { CartSlice } from "./Slices/CartSlice";
import { WishSlice } from "./Slices/WishSlice";

export const store = configureStore({
  reducer: {
    cart: CartSlice.reducer,
    wishlist: WishSlice.reducer,
  },
});

// Keep the cart when the page is reloaded
store.subscribe(() => {
  localStorage.setItem("cart", JSON.stringify(store.getState().cart));
  localStorage.setItem("wishlist", JSON.stringify(store.getState().wishlist));
});
