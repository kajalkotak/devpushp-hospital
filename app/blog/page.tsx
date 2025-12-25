// app/blog/page.tsx

// app/components/BlogsSection.tsx

import Image from "next/image";
import Link from "next/link";

const blogs = [
  {
    slug: "healthy-pregnancy-tips",
    title: "Healthy Pregnancy: Essential Care Tips",
    excerpt:
      "Learn the most important tips to ensure a safe and healthy pregnancy for both mother and baby.",
    image: "/blog-1.jpg",
    date: "12 Aug 2025",
  },
  {
    slug: "pcos-symptoms-treatment",
    title: "PCOS: Symptoms, Causes & Treatment",
    excerpt:
      "Understand PCOS, its symptoms, causes, and available treatment options for better women’s health.",
    image: "/blog-2.jpg",
    date: "05 Aug 2025",
  },
  {
    slug: "newborn-care-guide",
    title: "Newborn Care: First 30 Days Guide",
    excerpt:
      "A complete guide for new parents on how to take care of their newborn baby.",
    image: "/blog-2.jpg",
    date: "28 Jul 2025",
  },
];

export default function BlogsPage() {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-center mb-12">
          Blogs & Articles
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div
              key={blog.slug}
              className="rounded-xl overflow-hidden shadow-lg"
            >
              <div className="relative h-56">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-6">
                <p className="text-sm text-gray-500 mb-2">{blog.date}</p>
                <h3 className="text-xl font-semibold mb-3">{blog.title}</h3>
                <p className="text-gray-700 mb-4">{blog.excerpt}</p>

                <Link
                  href={`/blog/${blog.slug}`}
                  className="text-blue-600 font-medium hover:underline"
                >
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
