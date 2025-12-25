// app/gallery/page.tsx

import Image from "next/image";

const images = [
  "/image-1.jpg",
  "/image-2.jpg",
  "/image-3.jpg",
  "/image-1.jpg",
  "/image-2.jpg",
  "/image-3.jpg",
  "/image-1.jpg",
  "/image-2.jpg",
  "/image-3.jpg",
];

export default function GalleryPage() {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-center mb-12">
          Hospital Gallery
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((src, index) => (
            <div
              key={index}
              className="relative h-64 rounded-xl overflow-hidden shadow-lg"
            >
              <Image
                src={src}
                alt={`Gallery image ${index + 1}`}
                fill
                className="object-cover hover:scale-105 transition duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
