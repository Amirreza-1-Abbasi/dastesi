import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
export const fetchMenu = createAsyncThunk("/menu/fetch" , async()=>{
        const data = await fetch("http://localhost:3000/categories")
        const res = data.json()
        return res
})
const mobileMenuSlice = createSlice({
    name : "mobileMenu",
    initialState : {
        mobilemenu : [],
        loading : true ,
        error : ""
    },
    extraReducers : (builder) => {
        builder.addCase(fetchMenu.fulfilled , (state , action) => {
            state.mobilemenu = action.payload
            state.loading = false
            state.error = ""
        }).addCase(fetchMenu.pending , (state) => {
            state.loading = true
        }).addCase(fetchMenu.rejected,(state) =>{
            state.error = "server reject ..!"
        })
    }
})
export default mobileMenuSlice.reducer