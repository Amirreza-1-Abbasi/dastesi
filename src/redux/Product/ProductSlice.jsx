import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
export const fetchProduct = createAsyncThunk("/product/fetch" , async()=>{
        const data = await fetch("http://localhost:3000/products")
        const res = data.json()
        return res
})
const ProductSlice = createSlice({
    name : "product",
    initialState : {
        product : [],
        loading : true ,
        error : ""
    },
    extraReducers : (builder) => {
        builder.addCase(fetchProduct.fulfilled , (state , action) => {
            state.product = action.payload
            state.loading = false
            state.error = ""
        }).addCase(fetchProduct.pending , (state) => {
            state.loading = true
        }).addCase(fetchProduct.rejected,(state) =>{
            state.error = "server reject ..!"
        })
    }
})
export default ProductSlice.reducer