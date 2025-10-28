import { createSlice } from "@reduxjs/toolkit";
import { RxValue } from "react-icons/rx";

const CounterSlice = createSlice({
     name: "Counter",
     initialState: {
        value: 0,
     },
  reducers: {
    increment: (state) => (state.value += 1),
    decrement: (state) => (state.value -=1),
  },
});

export const {increment, decrement} = CounterSlice.actions;
export default CounterSlice.reducer;