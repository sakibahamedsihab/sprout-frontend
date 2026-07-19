import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";

const blogs = [
  {
    id: 1,
    title: "The Ultimate Guide to Monstera Deliciosa Care",
    excerpt: "Learn how to achieve those beautiful fenestrations and keep your Monstera thriving year-round.",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=800&auto=format&fit=crop",
    date: "Mar 15, 2024",
  },
  {
    id: 2,
    title: "5 Hard-to-Kill Plants for Beginners",
    excerpt: "No green thumb? No problem. These five resilient houseplants can survive almost anything.",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=800&auto=format&fit=crop",
    date: "Mar 10, 2024",
  },
  {
    id: 3,
    title: "How to Propagate Succulents Successfully",
    excerpt: "Turn one plant into many! A step-by-step guide to propagating your favorite succulents from leaves.",
    image: "https://images.unsplash.com/photo-1512411986429-b68142cc5d0b?q=80&w=800&auto=format&fit=crop",
    date: "Feb 28, 2024",
  }
];

export function BlogHighlights() {
  return (
    <section className="py-24 bg-[var(--color-surface)]">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-[var(--color-foreground)] mb-2">From the Sprout Blog</h2>
            <p className="text-[var(--color-muted)]">Expert tips, guides, and inspiration for plant parents.</p>
          </div>
          <Link href="/blog" className="hidden sm:block">
            <Button variant="ghost" className="text-[var(--color-primary)]">
              Read all articles <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <Link key={blog.id} href={`/blog/${blog.id}`} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 flex flex-col">
              <div className="h-48 overflow-hidden">
                <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <span className="text-xs font-semibold text-[var(--color-primary)] mb-2">{blog.date}</span>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[var(--color-primary)] transition-colors">{blog.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">
                  {blog.excerpt}
                </p>
                <div className="text-[var(--color-primary)] font-medium text-sm flex items-center mt-auto">
                  Read article <ArrowRight className="ml-1 h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center sm:hidden">
          <Link href="/blog">
            <Button variant="secondary" className="w-full">
              Read all articles
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
