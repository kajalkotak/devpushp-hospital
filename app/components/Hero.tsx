// app/components/Hero.tsx

"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative  w-full h-[21vh] md:h-[70vh]">
      {/* DESKTOP IMAGE */}
      <Image
        src="https://devpushpdivahospital.com/wp-content/themes/ddh/assets/images/HomePageBanner.jpg"
        alt="Devpushp Diva Hospital"
        fill
        className="hidden md:block object-cover"
      />

      {/* MOBILE IMAGE (same image but different behavior) */}
      <Image
        src="https://devpushpdivahospital.com/wp-content/themes/ddh/assets/images/HomePageBanner.jpg"
        alt="Devpushp Diva Hospital"
        fill
        className="block md:hidden object-contain bg-white"
      />
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="absolute inset-0 z-10 flex items-center ">
        {/* <div className="px-6 md:px-12   max-w-3xl text-white">
          <h1 className="text-xl md:text-5xl font-bold leading-tight ">
            Devpushp Diva Hospital
          </h1>
          <p className="mt-4 text-sm md:text-xl">
            Advanced Care for Women & Children
          </p>
          <button className="mt-6 bg-red-500 hover:bg-red-600 transition px-6 py-6 rounded-lg font-medium">
            Book Appointment
          </button>
        </div> */}
      </div>
    </section>
  );
}
