import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
export const fetch6Slider = createAsyncThunk("/slider6/fetch" , async()=>{
        const data = await fetch("http://localhost:3000/slider6")
        const res = data.json()
        return res
})
const Slider6Slice = createSlice({
    name : "slider6",
    initialState : {
        slider6 : [],
        loading : true ,
        error : ""
    },
    extraReducers : (builder) => {
        builder.addCase(fetch6Slider.fulfilled , (state , action) => {
            state.slider6 = action.payload
            state.loading = false
            state.error = ""
        }).addCase(fetch6Slider.pending , (state) => {
            state.loading = true
        }).addCase(fetch6Slider.rejected,(state) =>{
            state.error = "server reject ..!"
        })
    }
})
export default Slider6Slice.reducer