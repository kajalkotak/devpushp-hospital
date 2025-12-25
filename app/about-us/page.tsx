// app/about/page.tsx

import Image from "next/image";


export default function AboutPage() {
  return (
    <main>
      {/* page header */}
      <section className="bg-red-300 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About Devpushp Diva Hospital
          </h1>
          <p className="text-lg md:text-xl opacity-90">
            Compassionate care for women & children
          </p>
        </div>
      </section>

      {/* about hospital */}

      {/* ===== ABOUT HOSPITAL ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative h-80 md:h-[420px] rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/aboutimg.png"
              alt="Devpushp Diva Hospital"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl font-bold mb-6">
              Trusted Women’s Healthcare Center
            </h2>

            <p className="text-gray-700 text-lg mb-4 leading-relaxed">
              Devpushp Diva Hospital is a specialized women’s healthcare
              hospital dedicated to providing comprehensive medical services for
              women and children with compassion, expertise, and advanced
              technology.
            </p>

            <p className="text-gray-700 text-lg leading-relaxed">
              Our experienced doctors, modern infrastructure, and patient-first
              approach ensure safe treatment, accurate diagnosis, and complete
              care at every stage of life.
            </p>
          </div>
        </div>
      </section>

      {/* ===== VISION & MISSION ===== */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-white p-8 rounded-xl shadow">
            <h3 className="text-2xl font-bold mb-4 text-blue-600">
              Our Vision
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              To be a trusted healthcare destination delivering ethical,
              affordable, and advanced medical care for women and families.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow">
            <h3 className="text-2xl font-bold mb-4 text-blue-600">
              Our Mission
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              To provide high-quality healthcare through skilled professionals,
              modern technology, and compassionate patient care in a safe and
              supportive environment.
            </p>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose Devpushp Diva Hospital
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              "Experienced Specialists",
              "Advanced Medical Technology",
              "Personalized Patient Care",
              "Ethical & Transparent Treatment",
            ].map((item, index) => (
              <div
                key={index}
                className="p-6 rounded-xl shadow text-center hover:shadow-lg transition"
              >
                <p className="text-lg font-medium text-gray-800">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
