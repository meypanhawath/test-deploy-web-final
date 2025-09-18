import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// Icon Import
import { FaStar } from "react-icons/fa";

// Import img
import profile1 from "../../assets/profile-user1.jpg";
import profile2 from "../../assets/profile-user2.jpg";
import profile3 from "../../assets/profile-user3.png"; 

import { Autoplay, Pagination } from "swiper/modules";
import GlassCard from '../glass/GlassCard';


const Testimony = () => {
  return (
    <>
    <Swiper
  slidesPerView={3}
  spaceBetween={300}
  pagination={{ clickable: true }}
  loop={true}
  autoplay={{ delay: 1000, disableOnInteraction: false}}
  modules={[Pagination, Autoplay]}
  className="w-full h-[35vh] max-w-screen-xl mx-auto"
>
  <SwiperSlide>
    <GlassCard width="w-120" height="h-65" className="px-10 py-5 flex flex-col justify-center">
      <div className="flex gap-2 w-full">
        <FaStar className="text-3xl mb-3 fill-yellow-300"/>
        <FaStar className="text-3xl mb-3 fill-yellow-300"/>
        <FaStar className="text-3xl mb-3 fill-yellow-300"/>
        <FaStar className="text-3xl mb-3 fill-yellow-300"/>
        <FaStar className="text-3xl mb-3 fill-yellow-300"/>
      </div>
      <p className="text-lg font-desc italic font-bold">
        "Profoly is a 10x solution for $0. It simply makes other options obsolete."
      </p>
      <div className="w-full flex gap-5 items-center">
        <img className="w-20 h-20 rounded-full mt-5" src={profile1} alt="" />
        <div className="text-md font-title font-bold flex flex-col">
          <h3>- Elon Mask</h3>
          <p className="font-normal ml-3">CEO of Tesla & SpaceX</p>
        </div>
      </div>
    </GlassCard>
  </SwiperSlide>

  <SwiperSlide>
    <GlassCard width="w-120" height="h-65" className="px-10 py-5 flex flex-col justify-center">
                <div className="flex gap-2 w-full">
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                </div>
                  <p className="text-lg font-desc italic font-bold">"I got a professional portfolio. They got... whatever it is they get. The price was right."</p>
                  <div className="w-full flex gap-5 items-center">
                    <img className="w-20 h-20 rounded-full mt-5" src={profile2} alt="" />
                    <div className="text-md font-title font-bold flex flex-col">
                      <h3>- Creed Bratton</h3>
                      <p className="font-normal ml-3">Quality Assurance</p>
                    </div>
                  </div>
                </GlassCard>

               
  </SwiperSlide>

  <SwiperSlide>
     <GlassCard width="w-120" height="h-65" className="px-10 py-5 flex flex-col justify-center">
                <div className="flex gap-2 w-full">
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                </div>
                  <p className="text-lg font-desc italic font-bold">"It's actually FREE? My nephew's portfolio looks like a crorepati made it! Very good!"</p>
                  <div className="w-full flex gap-5 items-center">
                    <img className="w-20 h-20 rounded-full mt-5" src={profile3} alt="" />
                    <div className="text-md font-title font-bold flex flex-col">
                      <h3>- Xavier Wilson</h3>
                      <p className="font-normal ml-3">Supportive Uncle & Advisor</p>
                    </div>
                  </div>
                </GlassCard>
  </SwiperSlide>

    <SwiperSlide>
     <GlassCard width="w-120" height="h-65" className="px-10 py-5 flex flex-col justify-center">
                <div className="flex gap-2 w-full">
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                </div>
                  <p className="text-lg font-desc italic font-bold">"It's actually FREE? My nephew's portfolio looks like a crorepati made it! Very good!"</p>
                  <div className="w-full flex gap-5 items-center">
                    <img className="w-20 h-20 rounded-full mt-5" src={profile3} alt="" />
                    <div className="text-md font-title font-bold flex flex-col">
                      <h3>- Xavier Wilson</h3>
                      <p className="font-normal ml-3">Supportive Uncle & Advisor</p>
                    </div>
                  </div>
                </GlassCard>
  </SwiperSlide>

    <SwiperSlide>
     <GlassCard width="w-120" height="h-65" className="px-10 py-5 flex flex-col justify-center">
                <div className="flex gap-2 w-full">
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                </div>
                  <p className="text-lg font-desc italic font-bold">"It's actually FREE? My nephew's portfolio looks like a crorepati made it! Very good!"</p>
                  <div className="w-full flex gap-5 items-center">
                    <img className="w-20 h-20 rounded-full mt-5" src={profile3} alt="" />
                    <div className="text-md font-title font-bold flex flex-col">
                      <h3>- Xavier Wilson</h3>
                      <p className="font-normal ml-3">Supportive Uncle & Advisor</p>
                    </div>
                  </div>
                </GlassCard>
  </SwiperSlide>

    <SwiperSlide>
     <GlassCard width="w-120" height="h-65" className="px-10 py-5 flex flex-col justify-center">
                <div className="flex gap-2 w-full">
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                  <FaStar className="text-3xl mb-3 fill-yellow-300"/>
                </div>
                  <p className="text-lg font-desc italic font-bold">"It's actually FREE? My nephew's portfolio looks like a crorepati made it! Very good!"</p>
                  <div className="w-full flex gap-5 items-center">
                    <img className="w-20 h-20 rounded-full mt-5" src={profile3} alt="" />
                    <div className="text-md font-title font-bold flex flex-col">
                      <h3>- Xavier Wilson</h3>
                      <p className="font-normal ml-3">Supportive Uncle & Advisor</p>
                    </div>
                  </div>
                </GlassCard>
  </SwiperSlide>
</Swiper>

    </>
  )
}

export default Testimony