import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetch2Slider } from "../../redux/Slider2/Slider2Slice";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

import { Navigation, EffectFade, Autoplay } from "swiper/modules";

const Slider2 = () => {
  const { slider2, loading, error } = useSelector((state) => state.slider2);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetch2Slider());
  }, [dispatch]);

  if (loading) return <div>در حال بارگذاری...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (!slider2 || slider2.length === 0) return null;

  return (
    <div className="w-full mt-4">
        <span className="2xl:text-[26px] text-[22px] mt-4 font-bold  block text-center mx-auto "> دسته بندی های منتخب</span>
      <Swiper
        modules={[Navigation, EffectFade, Autoplay]}
        
        speed={500}
        slidesPerView={6}
        spaceBetween={0}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        className="w-[70%] mx-auto  "
      >
        
        {slider2.map((item) => (
            
          <SwiperSlide key={item.id}>
            <div className="w-[75%] mr-[25px] hidden 2xl:block mt-10 overflow-hidden">
              <img
                src={item.image}
                alt={item.title || `slide-${item.id}`}
                className="rounded-lg object-contain"
              />
            </div>
          </SwiperSlide>
          
        ))}
      </Swiper>
      <div className="w-[90%] 2xl:hidden mx-auto grid grid-cols-2 gap-4">
  {slider2.map((item) => (
    <div key={item.id} className="w-full">
      <img
        className="w-full rounded-lg"
        src={item.image}
        alt={item.title}
      />
    </div>
  ))}
</div>
    </div>
  );
};

export default Slider2;
