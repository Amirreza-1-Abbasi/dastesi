import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
export const fetch2Footer = createAsyncThunk("/footer2/fetch" , async()=>{
        const data = await fetch("http://localhost:3000/footer2")
        const res = data.json()
        return res
})
const Footer2Slice = createSlice({
    name : "footer2",
    initialState : {
        footer2 : [],
        loading : true ,
        error : ""
    },
    extraReducers : (builder) => {
        builder.addCase(fetch2Footer.fulfilled , (state , action) => {
            state.footer2 = action.payload
            state.loading = false
            state.error = ""
        }).addCase(fetch2Footer.pending , (state) => {
            state.loading = true
        }).addCase(fetch2Footer.rejected,(state) =>{
            state.error = "server reject ..!"
        })
    }
})
export default Footer2Slice.reducer