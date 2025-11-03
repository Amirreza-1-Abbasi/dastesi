import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
export const fetch5Slider = createAsyncThunk("/slider5/fetch" , async()=>{
        const data = await fetch("http://localhost:3000/slider5")
        const res = data.json()
        return res
})
const Slider5Slice = createSlice({
    name : "slider5",
    initialState : {
        slider5 : [],
        loading : true ,
        error : ""
    },
    extraReducers : (builder) => {
        builder.addCase(fetch5Slider.fulfilled , (state , action) => {
            state.slider5 = action.payload
            state.loading = false
            state.error = ""
        }).addCase(fetch5Slider.pending , (state) => {
            state.loading = true
        }).addCase(fetch5Slider.rejected,(state) =>{
            state.error = "server reject ..!"
        })
    }
})
export default Slider5Slice.reducer