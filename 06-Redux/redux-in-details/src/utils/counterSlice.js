import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name: "counter",
    initialState: {
        count:0
    },
    reducers: {
        increment: (state,action) => {
            console.log(action);
            
            state.count += 1  
            
        },
        decrement: (state) => {
            state.count -= 1;
        },
        reset: (state) => {
            state.count = 0;
        }

    }

})
console.log(counterSlice.reducer)


export const { increment, decrement, reset } = counterSlice.actions;

export default counterSlice.reducer