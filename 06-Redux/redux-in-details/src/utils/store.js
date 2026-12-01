import {configureStore} from "@reduxjs/toolkit"
import counterReducer from "./counterSlice"
import likeReducer from "./likeSlice"

export const store = configureStore({
    reducer: {
        counter: counterReducer,
        likes:likeReducer
    },
    
    
})