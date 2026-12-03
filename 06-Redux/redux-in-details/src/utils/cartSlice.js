import { createSlice } from "@reduxjs/toolkit";

const cart = createSlice({
  name: "cart",

  initialState: {
    productItems: [],
  },

  reducers: {
    addProduct: (state, action) => {
      // console.log(action.payload)

      state.productItems.push(action.payload);
    },

    removeProduct: (state, action) => {
      const index = state.productItems.findIndex(
        (item) => item.id === action.payload,
      );

      if (index !== -1) {
        state.productItems.splice(index, 1);
      }
    },
  },
});

export const { addProduct,removeProduct } = cart.actions
export default cart.reducer

