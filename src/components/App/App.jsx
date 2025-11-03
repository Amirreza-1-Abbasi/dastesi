import { Provider } from "react-redux";
import Menu from "../Menu/Menu";
import store from "../../redux/store";
import MobileMenu from "../mobileMenu/mobileMenu";
import { useState } from "react";
import MobileMenuWrapper from "../mobileMenu/mobile-btn";
import Slider from "../Slider1/Slider";
import Product from "../Product/Product";
import Slider2 from "../Slider2/Slider2";
import Slider3 from "../Slider3/Slider3";
import Slider4 from "../Slider4/Slider4";
import Product3 from "../Product3/Product3";
import Slider5 from "../Slider5/Slider5";
import Slider6 from "../Slider6/Slider6";
import Footer1 from "../Footer1/Footer1";
import Footer2 from "../Footer2/Footer2";

const App = () => {
    return ( <div dir="rtl" className="bg-gray-100 overflow-y-auto">
        <div className="top-0 right-0 left-0  z-50">
            <nav className="bg-white flex shadow-md sm:block">
              <Provider store={store}>
              <MobileMenu/>
              </Provider>

                <div className="flex justify-center 2xl:gap-20 items-center w-[80%] mx-auto 2xl:h-32 h-1 ">
                    <img className="w-17 2xl:w-27 mr-11 hidden 2xl:block mt-15 mb-5" src="../../../public/images/logo.png" alt=""></img>
                    <div className="2xl:block hidden 2xl:relative 2xl:w-[360px]">
            <input type="text" 
                   className=" hidden 2xl:block 2xl:w-[360px] 2xl:px-4 2xl:py-2 2xl:pr-10 2xl:bg-gray-300 2xl:rounded-lg focus:outline-none focus:border-blue-500" 
                   placeholder="جستجو محصولات"></input>
            <button className="hidden 2xl:block 2xl:absolute 2xl:right-2 2xl:top-1/2 2xl:transform 2xl:-translate-y-1/2">
              <svg className="w-5 h-5 hidden 2xl:block text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </button>
          </div>
          <div className=" md:flex items-center flex flex-wrap ">
          <div className="ml-[0px] w-89 hidden 2xl:block">
            <div className="flex">
          <div><a href="#" className="text-gray-400 text-[14px] ml-[25px] hover:text-gray-900">باشگاه مشتریان</a></div>
          <div><a href="#" className="text-gray-400 text-[14px] ml-[25px] hover:text-gray-900">بلاگ</a></div>
          <div><a href="#" className="text-gray-400 text-[14px] ml-[25px] hover:text-gray-900">ارتباط ما</a></div>
          <div><a href="#" className="text-gray-400 text-[14px] hover:text-gray-900">درباره ما</a></div>
          </div>
        </div>
        <div className="flex gap-50">
          <div>
            <img className="w-17 2xl:w-27 mr-11 2xl:hidden mt-15 mb-5" src="../../../public/images/logo.png" alt=""></img>
          </div>
          <div className="flex items-center gap-3 justify-around mt-10 ">
            <a href="#" className="relative  hidden 2xl:block bg-gray-100 p-1.5 rounded">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-red-500 hover:text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">0</span>
            </a>
            <a href="#" className="relative 2xl:hidden p-1 sm:p-1.5 rounded">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 sm:h-7 sm:w-7 text-gray-500 hover:text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 4a6 6 0 016 6 6 6 0 01-1.293 3.707l3.576 3.576a1 1 0 11-1.414 1.414l-3.576-3.576A6 6 0 1110 4z" />
              </svg>
            </a>
            <a href="#" className="relative  p-1 2xl:hidden sm:p-1.5 rounded">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 sm:h-7 sm:w-7 text-gray-500 hover:text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.121 17.804A7.978 7.978 0 0112 15c2.236 0 4.26.927 5.879 2.42M15 10a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <svg className="w-5 h-5 hidden 2xl:block text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </a>
            <a href="#" className="relative bg-gray-100 2xl:hidden sm:p-1.5 rounded">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6  text-red-500 hover:text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-red-500 text-white text-[10px] sm:text-xs rounded-full h-4 w-4 flex items-center justify-center">
                0
              </span>
            </a>
            
            <a href="#" className="bg-blue-500 mr-[15px] text-[14px] hidden 2xl:block text-white px-4 py-2 rounded-lg hover:bg-blue-600">ورود و ثبت نام</a>
          </div>
          </div>
        </div>
          
                   
                </div>
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex justify-between items-center h-12">
                <div className="flex justify-between w-full">
                  
                <Provider store={store}>
                  <Menu/>
                </Provider>
                
                </div>
              </div>
            </div>
            </nav>
            <Provider store={store}>
        <Slider/>
        <Product/>
        <Slider2/>
        <Slider3/>
        <Product3/>
        <Slider4/>
        <Slider5/>
        <Slider6/>
        <Footer1/>
        <Footer2/>
        </Provider>
        
        </div>

        
    </div> );
}
 
export default App ;