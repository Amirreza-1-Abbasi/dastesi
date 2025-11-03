import * as Icons from "lucide-react";
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetch1Footer } from "../../redux/Footer1/Footer1Slice";

const Footer1 = () => {
    const { footer1, loading, error } = useSelector((state) => state.footer1);
      const dispatch = useDispatch();
    
      useEffect(() => {
        dispatch(fetch1Footer());
      }, [dispatch]);
      const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
    
    return ( 
        <div className="w-[100%] mt-16 bg-gray-300">
            <div className="2xl:w-[70%] 2xl:flex mx-auto gap-7  w-[90%] justify-center items-center">
                {footer1?.map((item) => {
                    const Icon = Icons[item.icon]
                    return (
                        <div className="flex gap-1 2xl:mt-[29px] 2xl:mb-[29px] 2xl:p-0 p-4">
                            <Icon size={18} className="text-gray-600 mt-[2px]" />
                            <p className="text-[15px] text-gray-600">{item.value}</p>
                            
                        </div>
                    )
                })}
                <div className="hidden 2xl:flex mb-[29px] mt-[29px]">
                     <button onClick={scrollToTop} className="bg-gray-600 flex mr-[10px] text-white p-1.5 text-[13px] 
                rounded-sm shadow-lg hover:bg-gray-400 transition" > برو بالا 
                                <div className="flex items-center justify-center">
                                     <div className="mt-2 mr-[30px] border-l-4 border-r-4 border-b-4 border-transparent border-t-4 border-t-white">
                                        </div> 
                                        </div> 
                                        </button> 
                                        </div>
            </div>
        </div>
     );
}
 
export default Footer1;