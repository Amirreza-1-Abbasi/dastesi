import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
export const fetchProductt = createAsyncThunk("/productt/fetch" , async()=>{
        const data = await fetch("http://localhost:3000/products-2")
        const res = data.json()
        return res
})
const ProducttSlice = createSlice({
    name : "productt",
    initialState : {
        productt : [],
        loading : true ,
        error : ""
    },
    extraReducers : (builder) => {
        builder.addCase(fetchProductt.fulfilled , (state , action) => {
            state.productt = action.payload
            state.loading = false
            state.error = ""
        }).addCase(fetchProductt.pending , (state) => {
            state.loading = true
        }).addCase(fetchProductt.rejected,(state) =>{
            state.error = "server reject ..!"
        })
    }
})
export default ProducttSlice.reducer