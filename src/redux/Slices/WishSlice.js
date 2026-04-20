import { createSlice } from "@reduxjs/toolkit";

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem("wishlist"));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

/** A list of product ids, the newest one first. */
export const WishSlice = createSlice({
  name: "wishlist",
  initialState: load,
  reducers: {
    toggleWish: (state, { payload: id }) => (state.includes(id) ? state.filter((other) => other !== id) : [id, ...state]),
  },
});

export const { toggleWish } = WishSlice.actions;
