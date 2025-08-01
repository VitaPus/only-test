import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation as SwiperNav, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './slider.scss';

import { SliderProps } from "../types/types";

export const Slider: React.FC<SliderProps> = ({ currentEvent, historicDates, sliderRef }) => {
  const current = historicDates[currentEvent];

  return (
    <div ref={sliderRef} className="historic-dates__slider slider">
      <p className="slider__mobile-title">{current.title}</p>
      <button className="slider__btn slider__btn_prev"></button>

      <Swiper
        modules={[SwiperNav, Pagination]}
        spaceBetween={80}
        slidesPerView={4}
        breakpoints={{
          320: { slidesPerView: 1.5, spaceBetween: 25 },
          769: { slidesPerView: 3, spaceBetween: 80 },
          1025: { slidesPerView: 4, spaceBetween: 80 },
        }}
        navigation={{
          prevEl: '.slider__btn_prev',
          nextEl: '.slider__btn_next',
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
      >
        {current.events.map((event, idx) => (
          <SwiperSlide key={idx} className="slider__slide">
            <p className="slider__year">{event.date}</p>
            <p className="slider__description">{event.description}</p>
          </SwiperSlide>
        ))}
      </Swiper>

      <button className="slider__btn slider__btn_next"></button>
    </div>
  );
};
