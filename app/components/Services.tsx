// app/components/Services.tsx

import Link from "next/link";
import { services } from "../data/servicesData";

export default function Services() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading + Subheading */}
        <h2 className="text-xl md:text-2xl font-bold text-black">
          Our Services
        </h2>
        <p className="mt-4 text-blue-400 text-3xl md:text-4xl uppercase">
          Experience the
        </p>
        <p className="text-blue-400 text-3xl md:text-4xl uppercase">
          Best in Healthcare
        </p>

        {/* Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-lg transition w-full "
            >
              <h3 className="text-xl font-semibold text-gray-800">
                {service.title}
              </h3>
              <p className="mt-3 text-gray-600">{service.shortDesc}</p>
              <Link
                href={`/services/${service.id}`}
                className="mt-4 text-blue-500 hover:underline font-medium"
              >
                Read More ➡️
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
