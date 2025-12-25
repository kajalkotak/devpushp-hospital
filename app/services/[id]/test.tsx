// app/services/[id]/test.tsx

// app/services/[id]/page.tsx

"use client";

import { services } from "@/app/data/servicesData";
import { notFound } from "next/navigation";

export default function ServiceDetailPage({
  params,
}: {
  params: { id: string };
}) {
  console.log("Params ID:", params.id);

  const service = services.find((item) => item.id === params.id);

  if (!service) {
    console.log("Service not found!");
    notFound();
  }

  return (
    <div>
      <h1>{service.title}</h1>
      <p>{service.longDesc}</p>
    </div>
  );
}
