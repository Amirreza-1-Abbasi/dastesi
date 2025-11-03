import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
export const fetchSlider = createAsyncThunk("/slider/fetch" , async()=>{
        const data = await fetch("http://localhost:3000/slider")
        const res = data.json()
        return res
})
const SliderSlice = createSlice({
    name : "slider",
    initialState : {
        slider : [],
        loading : true ,
        error : ""
    },
    extraReducers : (builder) => {
        builder.addCase(fetchSlider.fulfilled , (state , action) => {
            state.slider = action.payload
            state.loading = false
            state.error = ""
        }).addCase(fetchSlider.pending , (state) => {
            state.loading = true
        }).addCase(fetchSlider.rejected,(state) =>{
            state.error = "server reject ..!"
        })
    }
})
export default SliderSlice.reducer