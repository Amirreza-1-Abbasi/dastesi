import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchProduct } from "../../redux/Product/ProductSlice"
import { fetchProductt } from "../../redux/Product1/Product1Slice"
import Countdown from "./Clock"
const Product = () => {
    const {product , loading , error} = useSelector(state => state.product)
        const dispatch = useDispatch()
        useEffect (()=>{
            dispatch(fetchProduct())
        } , [])
     const {productt , loadingg , errorr} = useSelector(state => state.productt)
        const dispatchh = useDispatch()
        useEffect (()=>{
            dispatchh(fetchProductt())
        } , [])   
    return ( <>
        <div className=" mx-auto mt-10 2xl:w-[65%] w-[99%]   "> 
            <div className="p-7 bg-gray-300  rounded-md">
            <div className="h-[10%] flex mb-10">
                <div className="2xl:text-[34px] text-[25px] mx-auto font-bold text-gray-600">
                    <span className="text-red-600">%</span>
                    <span> تخفیف‌های روزانه دسترسی </span>
                    
                </div>
                <div className="2xl:mr-[600px] hidden 2xl:block text-[32px] mt-1 text-gray-600">
                    <span><><Countdown hours={1} minutes={30} seconds={0} /></></span>
                </div>
            </div>
            <div className="h-[90%]  flex flex-wrap">
                <div className="flex flex-wrap justify-start gap-4">
  {productt.map((item, idx) => (
    <div key={item.id} className="2xl:w-[330px] 2xl:h-[560px] hover:shadow-lg w-[940%]  flex 2xl:flex-col cursor-pointer 2xl:mb-0 mb-10 bg-white mr-[10px] rounded-xl">
  <img
    
    className="mt-[15px] 2xl:w-[100%] 2xl:mr-0 mr-3 w-[35%]"
    src={item.image}
    alt={item.alt}
  />
  <div className="2xl:mt-0 mt-3">
    <h3 className="2xl:text-[18px] 2xl:mb-[50px] 2xl:mr-[15px] font-bold">{item.description}</h3>
    <div className="2xl:mb-[30px] 2xl:mt-0 mt-5">
      <span className="text-gray-500 line-through 2xl:mr-[15px] font-bold">{item.previous_price}</span>
      <span className="text-red-500 2xl:mr-[100px] text-[13px] mr-[15px] font-bold">{item.discount}</span>
    </div>
    <div className="2xl:mr-[200px] text-left ml-[15px] 2xl:mt-0 mt-5">
      <span className="text-blue-700 text-[18px] 2xl:text-[20px] font-bold">{item.price}</span>
      <span className="text-gray-500 text-[12px] font-bold">{item.currency}</span>
    </div>
  </div>
</div>

  ))}
</div>

                <div className="2xl:w-[40%] ">
                    {product?.map((item) =>{
                        return (
                    <div key={item.id} className="bg-white 2xl:w-[400px] w-[98%] hover:shadow-lg cursor-pointer 2xl:mr-10 mr-2.5 2xl:mt-0 2xl:mb-0 mb-10 rounded-xl h-auto">
    <div className="flex mb-10 ">
    <img
      className="2xl:w-[40%] w-[35%] mr-[10px]"
      src={item.image}
      alt={item.alt}
    />
    <div className="h-auto mt-[20px] mb-2">
      <h3 className="mb-[12px] font-bold">{item.description}</h3>
      <span className="line-through text-gray-600 font-bold">{item.previous_price}</span>
      <span className="2xl:mr-[30px] mr-[10px] text-[14px] text-red-500 font-bold">{item.discount}</span>
      <div className="mt-[10px] text-left ml-[15px]">
        <span className="text-[20px] text-blue-700 font-bold">{item.price}</span>
        <span className="text-[12px] text-gray-500 font-bold">{item.currency}</span>
      </div>
    </div>
    </div>
</div>

                        )
                    })}
                </div>
            </div>
            </div>
        </div>

    </> );
}
 
export default Product;