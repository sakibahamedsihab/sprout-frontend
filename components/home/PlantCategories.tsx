import Link from "next/link";

const categories = [
  { name: "Indoor", id: "indoor", image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=800&q=80" },
  { name: "Outdoor", id: "outdoor", image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=800&q=80" },
  { name: "Succulent", id: "succulent", image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?q=80&w=600&auto=format&fit=crop" },
  { name: "Rare Finds", id: "rare", image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=800&q=80" },
  { name: "Accessories", id: "accessories", image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&q=80" },
];

export function PlantCategories() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-7xl text-center">
        <h2 className="text-3xl font-bold text-[var(--color-foreground)] mb-2">Shop by Category</h2>
        <p className="text-[var(--color-muted)] mb-10">Find exactly what you are looking for.</p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((category) => (
            <Link 
              key={category.id} 
              href={`/explore?category=${category.id}`}
              className="group relative h-48 md:h-64 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all block"
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10" />
              <img 
                src={category.image} 
                alt={category.name} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 z-20 flex items-center justify-center">
                <span className="text-white font-semibold text-lg md:text-xl drop-shadow-md">
                  {category.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
