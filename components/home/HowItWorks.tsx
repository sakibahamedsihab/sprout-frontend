import { Search, ShieldCheck, Truck } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: Search,
      title: "1. Find Your Match",
      description: "Browse thousands of listings or use our AI Matchmaker to find the perfect plant for your space and lifestyle.",
    },
    {
      icon: ShieldCheck,
      title: "2. Connect & Buy",
      description: "Chat directly with sellers, negotiate prices, and make secure payments directly through the platform.",
    },
    {
      icon: Truck,
      title: "3. Receive & Grow",
      description: "Get your plant delivered locally or shipped. Then use our Plant Doctor to keep it thriving forever.",
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-[var(--color-foreground)] mb-4">How Sprout Works</h2>
          <p className="text-[var(--color-muted)] max-w-2xl mx-auto">
            Your journey to a greener home is just three simple steps away.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gray-100 -z-10" />

          {steps.map((step, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-24 h-24 bg-[var(--color-surface)] rounded-full flex items-center justify-center mb-6 shadow-sm border border-gray-100">
                <step.icon className="w-10 h-10 text-[var(--color-primary)]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed max-w-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
