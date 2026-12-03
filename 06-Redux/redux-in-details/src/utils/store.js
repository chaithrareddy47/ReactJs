import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";
import likeReducer from "./likeSlice";
import cartReducer from "./cartSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    likes: likeReducer,
    product: cartReducer,
  },
});


console.log(store.getState())