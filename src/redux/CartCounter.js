import { createSlice } from "@reduxjs/toolkit";
let getLocal = localStorage.getItem("cart");
let sum = 0;
if (getLocal) {
  getLocal = JSON.parse(getLocal);
  Object.keys(getLocal).forEach((key) => {
    const qty = getLocal[key].qty;
    sum += qty;
  });
}
const cartCounter = createSlice({
  name: "cart",
  initialState: {
    value: sum,
  },
  reducers: {
    setValue: (state, action) => {
      state.value = action.payload;
    },
  },
});
export const { setValue } = cartCounter.actions;
export default cartCounter.reducer;
