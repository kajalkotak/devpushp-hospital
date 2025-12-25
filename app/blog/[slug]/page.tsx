// app/blog/[slug]/page.tsx

import Image from "next/image";
import { blogs } from "@/app/data/blogsData";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;

  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    notFound();
  }

  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-6">
        {/* Title */}
        <h1 className="text-4xl font-bold mb-4">{blog.title}</h1>

        {/* Date */}
        <p className="text-gray-500 mb-8">{blog.date}</p>

        {/* Image */}
        <div className="relative w-full h-72 md:h-96 rounded-xl overflow-hidden mb-10">
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            className="object-cover"
          />
        </div>

        {/* Content */}
        <article className="prose prose-lg max-w-none">
          {blog.content.split("\n").map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </article>
      </div>
    </section>
  );
}
