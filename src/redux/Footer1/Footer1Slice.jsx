import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
export const fetch1Footer = createAsyncThunk("/footer1/fetch" , async()=>{
        const data = await fetch("http://localhost:3000/footer1")
        const res = data.json()
        return res
})
const Footer1Slice = createSlice({
    name : "footer1",
    initialState : {
        footer1 : [],
        loading : true ,
        error : ""
    },
    extraReducers : (builder) => {
        builder.addCase(fetch1Footer.fulfilled , (state , action) => {
            state.footer1 = action.payload
            state.loading = false
            state.error = ""
        }).addCase(fetch1Footer.pending , (state) => {
            state.loading = true
        }).addCase(fetch1Footer.rejected,(state) =>{
            state.error = "server reject ..!"
        })
    }
})
export default Footer1Slice.reducer