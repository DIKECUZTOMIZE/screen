import { createSlice } from "@reduxjs/toolkit";

let productSlice = createSlice({
  name: "products",
  initialState: {
    cart: [],
    isCart: false,
  },
  reducers: {
    cartClick: (state, action) => {
      const existing = state.cart.find((item) => item.id === action.payload.id);
      if (existing) {
        existing.qnt += 1; // increase
      } else {
        state.cart.push({
          ...action.payload,
          qnt: 1,
        });
        state.isCart=true
      }
    },
  },
});

export let { cartClick } = productSlice.actions;
export default productSlice.reducer;
