import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlics"

const store = configureStore({
    reducer: {
        counter:counterReducer
    }
})

export default store;