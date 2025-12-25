// app/services/[id]/page.tsx
import { services } from "@/app/data/servicesData";

import { notFound } from "next/navigation";
import Link from "next/link";

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params; // unwrap the Promise

  const service = services.find((item) => item.id === id);

  if (!service) {
    notFound();
  }

  return (
    <section className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          {service.title}
        </h1>
        <p className="mt-6 text-lg text-gray-600 leading-relaxed mb-10">
          {service.longDesc}
        </p>
        <Link
          href="/services"
          className="bg-blue-400 hover:bg-blue-500 rounded-xl text-white font-semibold mx-auto p-5 mt-10"
        >
          Back
        </Link>
      </div>
    </section>
  );
}
