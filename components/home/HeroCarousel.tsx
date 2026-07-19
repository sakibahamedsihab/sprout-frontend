"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";

const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=2070&auto=format&fit=crop",
    title: "Bring Nature Indoors",
    subtitle: "Discover rare and beautiful houseplants to transform your space.",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1497250681504-0ce3f0b2f15a?q=80&w=2070&auto=format&fit=crop",
    title: "Expert Plant Care",
    subtitle: "Use our AI Plant Doctor to diagnose and treat your leafy friends.",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1459156212016-c812468e2115?q=80&w=2005&auto=format&fit=crop",
    title: "Join the Community",
    subtitle: "Buy, sell, and share your plant journey with thousands of enthusiasts.",
  }
];

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/explore?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <section className="relative h-[65vh] min-h-[500px] w-full overflow-hidden bg-gray-900">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <div className="absolute inset-0 bg-black/40 z-10" /> {/* Overlay overlay */}
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Content */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
        <div className="max-w-3xl space-y-6 animate-in slide-in-from-bottom-5 duration-700 fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white drop-shadow-lg tracking-tight">
            {slides[currentSlide].title}
          </h1>
          <p className="text-lg md:text-xl text-gray-200 drop-shadow-md max-w-2xl mx-auto font-medium">
            {slides[currentSlide].subtitle}
          </p>

          <form
            onSubmit={handleSearch}
            className="mt-8 mx-auto max-w-xl relative flex items-center shadow-2xl"
          >
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-11 pr-32 py-4 border-transparent rounded-full leading-5 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)] sm:text-lg transition-all"
              placeholder="Search for plants (e.g. Monstera)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="absolute inset-y-1 right-1">
              <button
                type="submit"
                className="h-full px-6 flex items-center justify-center rounded-full bg-[var(--color-primary)] text-white font-medium hover:bg-[var(--color-primary-dark)] transition-colors"
              >
                Search <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          </form>
          
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Button
              variant="secondary"
              className="bg-white/10 hover:bg-white/20 text-white border-none backdrop-blur-md"
              onClick={() => router.push("/matchmaker")}
            >
              Try Plant Matchmaker
            </Button>
            <Button
              variant="secondary"
              className="bg-white/10 hover:bg-white/20 text-white border-none backdrop-blur-md"
              onClick={() => router.push("/plant-doctor")}
            >
              Diagnose a Plant
            </Button>
          </div>
        </div>
      </div>

      {/* Dots indicator */}
      <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              index === currentSlide ? "w-8 bg-[var(--color-primary)]" : "w-2.5 bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
