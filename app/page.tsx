// app/page.tsx

import Image from "next/image";
import Hero from "./components/Hero";
import Services from "./components/Services";
import DoctorSlider from "@/app/components/DoctorSlider";
import AboutUs from "./components/AboutUs";
import Testimonials from "./components/Testimonials";
import HospitalGlimpses from "./components/HospitalGlimpses";
import BlogsSection from "./components/BlogsSection";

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

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <DoctorSlider doctors={doctors} />
      <AboutUs />
      <Testimonials testimonials={testimonials} />
      <HospitalGlimpses />
      <BlogsSection />
    </>
  );
}
