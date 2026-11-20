// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";

// import required modules
import React from "react";

type SliderProps = {
  children: React.ReactNode;
};

export default function Slider({ children }: SliderProps) {
  return (
    <Swiper
      slidesPerView={2.5}
      spaceBetween={15}
      breakpoints={{
        640: {
          slidesPerView: 4.5,
          spaceBetween: 20,
        },
        1024: {
          slidesPerView: 5.5,
          spaceBetween: 20,
        },
        1280: {
          slidesPerView: 7.5,
          spaceBetween: 20,
        },
      }}
      className="mySwiper"
    >
      {React.Children.map(children, (child, index) => (
        <SwiperSlide
          key={React.isValidElement(child) ? (child.key ?? index) : index}
        >
          {child}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
