// app/components/HospitalGlimpses.tsx

import Image from "next/image";
import Link from "next/link";

const images = ["/image-1.jpg", "/image-2.jpg", "/image-3.jpg"];

export default function HospitalGlimpses() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-12">Hospital Glimpses</h2>

        {/* images */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {images.map((src, index) => (
            <div
              key={index}
              className="relative h-64 rounded-xl overflow-hidden shadow-lg"
            >
              <Image
                src={src}
                alt={`Hospital glimpse ${index + 1}`}
                fill
                className="object-cover hover:scale-105 transition duration-500"
              />
            </div>
          ))}
        </div>

        {/* button */}

        <div className="mt-10 mx-auto text-center">
          <Link
            href="/gallery"
            className="inline-block bg-blue-400 hover:bg-blue-500 text-white px-8 py-3 rounded-xl text-lg font-medium transition mx-auto"
          >
            View More
          </Link>
        </div>
      </div>
    </section>
  );
}
