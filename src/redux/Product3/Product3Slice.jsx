import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
export const fetch3Productt = createAsyncThunk("/productt3/fetch" , async()=>{
        const data = await fetch("http://localhost:3000/product3")
        const res = data.json()
        return res
})
const Productt3Slice = createSlice({
    name : "productt3",
    initialState : {
        productt3 : [],
        loading : true ,
        error : ""
    },
    extraReducers : (builder) => {
        builder.addCase(fetch3Productt.fulfilled , (state , action) => {
            state.productt3= action.payload
            state.loading = false
            state.error = ""
        }).addCase(fetch3Productt.pending , (state) => {
            state.loading = true
        }).addCase(fetch3Productt.rejected,(state) =>{
            state.error = "server reject ..!"
        })
    }
})
export default Productt3Slice.reducer