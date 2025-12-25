// app/components/AboutUs.tsx

import Image from "next/image";

export default function AboutUs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* left:image */}
        <div className="relative w-full h-80 md:h-[420px] rounded-2xl overflow-hidden">
          <Image
            src="/aboutimg.png"
            alt="About image"
            fill
            className="object-cover"
          />
        </div>

        {/* right:content */}
        <div>
          <h2 className="text-4xl font-bold text-blue-400 mb-6">About Us</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Devpushp Diva Hospital is a dedicated women’s healthcare center
            committed to providing compassionate, advanced, and personalized
            medical care for every stage of a woman’s life.
          </p>

          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            With experienced specialists, modern infrastructure, and a
            patient-first approach, we ensure safe diagnosis, effective
            treatment, and emotional support for women and families.
          </p>

          {/* HIGHLIGHTS */}
          <ul className="space-y-3 text-gray-800">
            <li>✔ Expert Gynecology & Maternity Care</li>
            <li>✔ Advanced Fertility & IVF Services</li>
            <li>✔ Modern Diagnostics & Laparoscopy</li>
            <li>✔ Compassionate & Ethical Medical Practice</li>
          </ul>

          <button className="bg-blue-400 hover:bg-blue-500 text-white font-semibold p-3 rounded-2xl mt-5">
            Read Our Story
          </button>
        </div>
      </div>
    </section>
  );
}
