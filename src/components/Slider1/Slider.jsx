import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSlider } from "../../redux/Slider1/SliderSlice";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

import { Navigation, EffectFade, Autoplay } from "swiper/modules";

const Slider = () => {
  const { slider, loading, error } = useSelector((state) => state.slider);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchSlider());
  }, [dispatch]);

  if (loading) return <div>در حال بارگذاری...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (!slider || slider.length === 0) return null;

  return (
    <div className="w-full">
      <Swiper
        modules={[Navigation, EffectFade, Autoplay]}
        effect="fade"
        speed={500}
        slidesPerView={1}
        spaceBetween={0}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
      >
        {slider.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="w-full mt-10 overflow-hidden flex justify-center items-center">
              <img
                src={item.image}
                alt={item.title || `slide-${item.id}`}
                className="w-[94%] 2xl:w-[65%]  rounded-lg object-contain"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;
