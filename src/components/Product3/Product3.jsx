import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetch3Productt } from "../../redux/Product3/Product3Slice"
const Product3 = () => {
     const {productt3 , loadingg , errorr} = useSelector(state => state.productt3)
            const dispatchh = useDispatch()
            useEffect (()=>{
                dispatchh(fetch3Productt())
            } , []) 
    return ( 
        <div className="mb-16 hidden 2xl:block">
            <div className="mt-10 mb-8">
                <h3 className="text-[25px] font-bold text-gray-700 text-center">چرا دسترسی رو برای خرید انتخاب کنیم ؟</h3>
            </div>
            <div className=" w-[70%] grid grid-cols-4 gap-8 mx-auto items-center ">
                {productt3?.map((item) => (
                    <div className=" mx-auto text-center items-center flex flex-col">
                        <img className="w-[20%]" src={item.image} alt={item.alt} />
                        <h4 className="font-bold text-gray-500 mt-2">{item.description}</h4>
                        <p className="mt-5 text-[14px] text-gray-600 font-bold">{item.discription2}</p>
                    </div>
                ))}
            </div>
        </div>
     );
}
 
export default Product3;