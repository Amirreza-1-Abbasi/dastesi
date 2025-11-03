import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
export const fetch4Slider = createAsyncThunk("/slider4/fetch" , async()=>{
        const data = await fetch("http://localhost:3000/slider4")
        const res = data.json()
        return res
})
const Slider4Slice = createSlice({
    name : "slider4",
    initialState : {
        slider4 : [],
        loading : true ,
        error : ""
    },
    extraReducers : (builder) => {
        builder.addCase(fetch4Slider.fulfilled , (state , action) => {
            state.slider4 = action.payload
            state.loading = false
            state.error = ""
        }).addCase(fetch4Slider.pending , (state) => {
            state.loading = true
        }).addCase(fetch4Slider.rejected,(state) =>{
            state.error = "server reject ..!"
        })
    }
})
export default Slider4Slice.reducer