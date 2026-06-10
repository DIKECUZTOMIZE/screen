import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../productSlice/productsSlice.jsx";
export let store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});
