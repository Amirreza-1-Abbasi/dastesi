import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
export const fetch2Slider = createAsyncThunk("/slider2/fetch" , async()=>{
        const data = await fetch("http://localhost:3000/slider2")
        const res = data.json()
        return res
})
const Slider2Slice = createSlice({
    name : "slider2",
    initialState : {
        slider2 : [],
        loading : true ,
        error : ""
    },
    extraReducers : (builder) => {
        builder.addCase(fetch2Slider.fulfilled , (state , action) => {
            state.slider2 = action.payload
            state.loading = false
            state.error = ""
        }).addCase(fetch2Slider.pending , (state) => {
            state.loading = true
        }).addCase(fetch2Slider.rejected,(state) =>{
            state.error = "server reject ..!"
        })
    }
})
export default Slider2Slice.reducer