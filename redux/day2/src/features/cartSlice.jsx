/* eslint-disable no-undef */
import { createSlice } from "@reduxjs/toolkit";

let cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItems: [],
  },
  reducers: {
    addToCart: (state, action) => {
      let { id } = action.payload;
      let isExits = state.cartItems.find((elem) => elem.id === id);

      if (isExits) {
        isExits.qnt += 1;
      } else {
        state.cartItems.push({ ...action.payload, qnt: 1 });
      }
    },

    removeFromCart: () => {
      state.cartItems = [];
    },
  },
});

export let { addToCart, removeFromCart } = cartSlice.actions;

export default cartSlice.reducer;
