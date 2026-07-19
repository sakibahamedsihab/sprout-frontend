import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog | Sprout",
  description: "Plant care tips, guides, and inspiration.",
};

const blogs = [
  {
    id: 1,
    title: "The Ultimate Guide to Monstera Deliciosa Care",
    excerpt: "Learn how to achieve those beautiful fenestrations and keep your Monstera thriving year-round.",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=800&auto=format&fit=crop",
    date: "Mar 15, 2024",
    category: "Plant Care",
  },
  {
    id: 2,
    title: "5 Hard-to-Kill Plants for Beginners",
    excerpt: "No green thumb? No problem. These five resilient houseplants can survive almost anything.",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=800&auto=format&fit=crop",
    date: "Mar 10, 2024",
    category: "Guides",
  },
  {
    id: 3,
    title: "How to Propagate Succulents Successfully",
    excerpt: "Turn one plant into many! A step-by-step guide to propagating your favorite succulents from leaves.",
    image: "https://images.unsplash.com/photo-1512411986429-b68142cc5d0b?q=80&w=800&auto=format&fit=crop",
    date: "Feb 28, 2024",
    category: "Propagation",
  }
];

export default function BlogPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-24">
      <div className="container mx-auto px-4 max-w-7xl">
        
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-foreground)]">Sprout Journal</h1>
          <p className="text-lg text-[var(--color-muted)] max-w-2xl mx-auto">
            Your go-to source for plant care tips, propagation guides, and botanical inspiration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <Link key={blog.id} href={`/blog/${blog.id}`} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 flex flex-col">
              <div className="h-56 overflow-hidden relative">
                <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-[var(--color-primary)] shadow-sm">
                  {blog.category}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-1">
                <span className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider">{blog.date}</span>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-[var(--color-primary)] transition-colors leading-snug">{blog.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-8 flex-1">
                  {blog.excerpt}
                </p>
                <div className="text-[var(--color-primary)] font-medium text-sm flex items-center mt-auto group-hover:underline">
                  Read full article <ArrowRight className="ml-1 h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}
