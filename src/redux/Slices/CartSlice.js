import { createSlice } from "@reduxjs/toolkit";

const loadCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem("cart"));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

export const CartSlice = createSlice({
  name: "cart",
  initialState: loadCart(),
  reducers: {
    add: (state, action) => {
      const item = state.find((i) => i.id === action.payload.id);
      if (item) item.quantity += 1;
      else state.push({ ...action.payload, quantity: 1 });
    },
    decrease: (state, action) => {
      const item = state.find((i) => i.id === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
    },
    clear: () => [],
    restore: (state, action) => {
      const { item, index } = action.payload;
      if (!state.some((i) => i.id === item.id)) state.splice(index, 0, item);
    },
    remove: (state, action) => {
      return state.filter((item) => item.id !== action.payload);
    },
  },
});

export const { add, decrease, remove, clear, restore } = CartSlice.actions;
export default CartSlice.reducer;
