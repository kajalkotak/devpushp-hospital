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
];

export default function BlogsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-12">Blogs & Articles</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogs.map((blog) => (
            <div
              key={blog.slug}
              className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition"
            >
              {/* images */}

              <div className="relative h-56">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* content */}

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

        <div className="text-center mt-12">
          <Link
            href="/blogs"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full text-lg hover:bg-blue-700 transition"
          >
            View All Blogs
          </Link>
        </div>
      </div>
    </section>
  );
}
