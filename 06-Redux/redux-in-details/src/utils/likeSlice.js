import { createSlice } from "@reduxjs/toolkit";



const likeSlice = createSlice({
    name: "likes",
    
    initialState: {
        likes:0
    },
    reducers: {
        likeBtn: (state) => {
            state.likes +=1
        }
    }
})

export const { likeBtn } = likeSlice.actions

export default likeSlice.reducer;