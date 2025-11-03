import { configureStore } from "@reduxjs/toolkit";
import MenuSlice from "./Menu/MenuSlice"
import mobileMenuSlice from "./mobile-menu/mobilemenuSlice"
import  SliderSlice from "./Slider1/SliderSlice";
import ProductSlice from "./Product/ProductSlice";
import ProducttSlice from "./Product1/Product1Slice";
import Slider2Slice from "./Slider2/Slider2Slice";
import Slider3Slice from "./Slider3/Slider3Slice";
import Slider4Slice from "./Slider4/Slider4Slice";
import Productt3Slice from "./Product3/Product3Slice";
import Slider5Slice from "./Slider5/Slider5Slice";
import Slider6Slice from "./Slider6/Slider6Slice";
import Footer1Slice from "./Footer1/Footer1Slice";
import Footer2Slice from "./Footer2/Footer2Slice";

const store = configureStore({
    reducer : {
        menu : MenuSlice,
        mobilemenu : mobileMenuSlice,
        slider : SliderSlice,
        product : ProductSlice,
        productt : ProducttSlice,
        slider2 : Slider2Slice,
        slider3 : Slider3Slice,
        slider4 : Slider4Slice,
        productt3 : Productt3Slice,
        slider5 : Slider5Slice,
        slider6 : Slider6Slice,
        footer1 : Footer1Slice,
        footer2 : Footer2Slice,
    }
})
export default store