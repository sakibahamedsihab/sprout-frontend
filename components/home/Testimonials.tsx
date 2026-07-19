import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Plant Enthusiast",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    content: "Sprout completely changed how I buy plants. I found a rare Thai Constellation at half the nursery price, and the seller was amazing!",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Casual Gardener",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
    content: "The AI Plant Doctor saved my dying Fiddle Leaf Fig. I just snapped a photo, and it told me exactly how to fix the overwatering issue.",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Seller on Sprout",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop",
    content: "I've turned my propagation hobby into a side hustle. The platform is so easy to use and the community is incredibly supportive.",
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-[var(--color-foreground)] mb-4">Loved by the Community</h2>
          <p className="text-[var(--color-muted)] max-w-2xl mx-auto">
            Don't just take our word for it. Here is what fellow plant lovers have to say about their Sprout experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative">
              <div className="flex gap-1 mb-6 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-8 italic leading-relaxed">
                "{t.content}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-[var(--color-primary-light)]" />
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">{t.name}</h4>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
