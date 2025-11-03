import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetch6Slider } from "../../redux/Slider6/Slider6Slice";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

import { Navigation, EffectFade, Autoplay } from "swiper/modules";

const Slider6 = () => {
  const { slider6, loading, error } = useSelector((state) => state.slider6);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetch6Slider());
  }, [dispatch]);

  if (loading) return <div>در حال بارگذاری...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (!slider6 || slider6.length === 0) return null;

  return (
    <div className="w-full mt-4">
        <span className="2xl:text-[26px] text-[22px] mt-10 font-bold text-gray-500 mr-5 block 2xl:mr-[280px]   ">محبوب ترین برند ها</span>
      <Swiper
        modules={[Navigation, EffectFade, Autoplay]}
        
        speed={500}
        breakpoints={{
    0: {
      slidesPerView: 2, // موبایل
    },
    768: {
      slidesPerView: 3, // تبلت (اختیاری)
    },
    1024: {
      slidesPerView: 4, // دسکتاپ
    },
  }}
        spaceBetween={15}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        className="2xl:w-[70%] w-[95%] mt-6 2xl:mt-12 mx-auto  "
      >
        
        {slider6.map((item) => (
            
          <SwiperSlide key={item.id}>
            <div className="2xl:w-[100%] w-[90%] shadow-sm cursor-pointer line-clamp-1 bg-white flex items-center flex-col  rounded-3xl mx-auto">
              <img
                src={item.image}
                alt={item.title || `slide-${item.id}`}
                className="  bg-white "
              />
              <p className="text-center mt-5 mb-3 line-clamp-1 flex items-center">{item.description}</p>
            </div>
          </SwiperSlide>
          
        ))}
      </Swiper>
      
    </div>
  );
};

export default Slider6;
