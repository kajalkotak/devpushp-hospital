// app/services/page.tsx

import Link from "next/link";
import { services } from "../data/servicesData";
import DoctorSlider from "../components/DoctorSlider";
import AboutUs from "../components/AboutUs";
import Testimonials from "../components/Testimonials";
import HospitalGlimpses from "../components/HospitalGlimpses";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services | Devpushp Diva Hospital",
  description:
    "Explore specialized gynecology, fertility, maternity, and women's healthcare services at Devpushp Diva Hospital.",
};

const doctors = [
  {
    name: "Dr. Nilesh Patel",
    message: "When it comes to women’s health...",
    photo: "/doctor1.png",
  },
  {
    name: "Dr. Niraj Shah",
    message: "Your journey to motherhood...",
    photo: "/doctor2.png",
  },
  {
    name: "Dr. Rakhee Shah",
    message: "Every woman deserves personalized care...",
    photo: "/doctor3.png",
  },
];

const testimonials = [
  {
    review:
      "I cannot thank Devpushp Diva Hospital enough for their incredible care during my IVF journey. The entire team was supportive and attentive, guiding us through each step with professionalism and compassion. Thanks to their expertise, we are now proud parents, and our dream has come true. Highly recommend their services for anyone seeking fertility treatments.",
    rating: 5,
    name: "Anjali Sharma",
  },
  {
    review:
      "From my first visit to the time I delivered, the care I received at Devpushp Diva Hospital was exceptional. The staff made me feel comfortable and informed throughout my pregnancy. Their thorough approach and attention to detail were evident in every appointment. I truly appreciate their dedication to providing such high-quality care.",
    rating: 4,
    name: "Neha Patel",
  },
  {
    review:
      "Devpushp Diva Hospital provided outstanding care during my treatment for a gynecological issue. The advanced facilities and the compassionate team made all the difference. The thorough explanations and the personalized treatment plan they provided helped me understand and manage my condition effectively. I am grateful for their support and expertise.",
    rating: 5,
    name: "Ritika Desai",
  },
];

export default function Services() {
  return (
    <>
      {/* page header */}
      <section className="bg-red-300 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Services</h1>
          <p className="text-lg md:text-xl opacity-90">
            Compassionate care for women & children
          </p>
        </div>
      </section>
      {/* ===== SERVICES SECTION ===== */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          {/* Heading */}
          <h2 className="text-xl md:text-2xl font-bold text-black text-center">
            Our Services
          </h2>

          {/* Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-lg transition"
              >
                <h3 className="text-xl font-semibold text-gray-800">
                  {service.title}
                </h3>
                <p className="mt-3 text-gray-600">{service.shortDesc}</p>
                <Link
                  href={`/services/${service.id}`}
                  className="mt-4 inline-block text-blue-500 hover:underline font-medium"
                >
                  Read More ➡️
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== DOCTOR SLIDER ===== */}
      <DoctorSlider doctors={doctors} />
      <AboutUs />
      <Testimonials testimonials={testimonials} />
      <HospitalGlimpses />
    </>
  );
}
