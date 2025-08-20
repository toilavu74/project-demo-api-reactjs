import { configureStore } from "@reduxjs/toolkit";
import CartCounter from "./CartCounter";

export const store = configureStore({
  reducer: {
    cart: CartCounter,
  },
});
