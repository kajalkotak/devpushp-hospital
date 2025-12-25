// app/components/DoctorSlider.tsx

"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";

interface Doctor {
  name: string;
  message: string;
  photo?: string;
}

interface Props {
  doctors: Doctor[];
}

export default function DoctorSlider({ doctors }: Props) {
  return (
    <section className="py-20 bg-gray-50 ">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-12 text-center">
          Doctor&apos;s Message
        </h2>

        <Swiper
          spaceBetween={50}
          slidesPerView={1}
          loop
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          modules={[Navigation, Pagination, Autoplay]}
        >
          {doctors.map((doc) => (
            <SwiperSlide key={doc.name}>
              <div className="bg-blue-400 rounded-xl p-6 flex flex-col md:flex-row gap-6 items-center max-w-7xl mx-auto h-70">
                {/* IMAGE */}
                <div className="relative w-28 h-28 md:w-36 md:h-36 flex-shrink-0">
                  <Image
                    src={doc.photo || "/images/default-doctor.png"}
                    alt={doc.name}
                    fill
                    className="rounded-xl  border-white object-cover"
                  />
                </div>

                {/* TEXT */}
                <div className="text-center md:text-left">
                  <h3 className="text-2xl md:text-3xl font-semibold text-white">
                    {doc.name}
                  </h3>
                  <p className="mt-4 text-white/90 text-base md:text-lg">
                    {doc.message}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
