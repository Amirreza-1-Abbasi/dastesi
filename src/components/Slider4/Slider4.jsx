import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetch4Slider } from "../../redux/Slider4/Slider4Slice";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

import { Navigation, EffectFade, Autoplay } from "swiper/modules";

const Slider4 = () => {
  const { slider4, loading, error } = useSelector((state) => state.slider4);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetch4Slider());
  }, [dispatch]);

  if (loading) return <div>در حال بارگذاری...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (!slider4 || slider4.length === 0) return null;

  return (
    <div className="2xl:w-[70%]  mx-auto bg-gray-300">
        <div className="flex items-center justify-center 2xl:pt-10 2xl:mb-15 mb-7 pt-6 mt-8 2xl:gap-200">
            <span className="text-[24px] font-bold text-gray-600">پر فروش ترین محصولات</span>
            <span className="hidden 2xl:block cursor-pointer">مشاهده همه محصولات</span>
        </div>
        <div className="w-[85%] mx-auto">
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
        spaceBetween={20}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
      >
        {slider4.map((item) => (
          <SwiperSlide key={item.id}>
            <div className=" mb-12 flex flex-col items-center justify-center w-full bg-white shadow-md rounded-lg cursor-pointer">
  <div className="bg-white w-full rounded-lg">
    <img src={item.image} alt={item.alt} className="mb-4 rounded " />
    <p className="text-gray-400 text-[13px] text-center mt-[10px] bg-white">{item.description}</p>
    <p className="text-gray-800 mt-[15px] text-center text-[15px] hover:text-blue-700">{item.discription2}</p>
    <div className="text-gray-700 text-center mt-[25px]">
      <span className="text-[20px] text-blue-700 font-bold">{item.price}</span>
      <span className="text-[12px]">{item.currency}</span>
    </div>
  </div>
</div>
          </SwiperSlide>
        ))}
      </Swiper>
      </div>
    </div>
  );
};

export default Slider4;
