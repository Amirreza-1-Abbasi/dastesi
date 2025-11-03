import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
export const fetch3Slider = createAsyncThunk("/slider3/fetch" , async()=>{
        const data = await fetch("http://localhost:3000/slider3")
        const res = data.json()
        return res
})
const Slider3Slice = createSlice({
    name : "slider3",
    initialState : {
        slider3 : [],
        loading : true ,
        error : ""
    },
    extraReducers : (builder) => {
        builder.addCase(fetch3Slider.fulfilled , (state , action) => {
            state.slider3 = action.payload
            state.loading = false
            state.error = ""
        }).addCase(fetch3Slider.pending , (state) => {
            state.loading = true
        }).addCase(fetch3Slider.rejected,(state) =>{
            state.error = "server reject ..!"
        })
    }
})
export default Slider3Slice.reducer