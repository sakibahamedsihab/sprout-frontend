import { Metadata } from "next";
import { Users, Target, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Sprout",
  description: "Learn about Sprout's mission to greenify the world.",
};

const team = [
  {
    name: "Alex Rivera",
    role: "Founder & CEO",
    image: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?q=80&w=300&auto=format&fit=crop",
  },
  {
    name: "Samantha Wu",
    role: "Head of AI Diagnostics",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop",
  },
  {
    name: "Marcus Johnson",
    role: "Community Lead",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white py-24">
      <div className="container mx-auto px-4 max-w-5xl space-y-24">
        
        {/* Hero & Mission */}
        <section className="text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold text-[var(--color-foreground)]">
            Our Mission is to <span className="text-[var(--color-primary)]">Greenify</span> the World.
          </h1>
          <p className="text-xl text-[var(--color-muted)] max-w-2xl mx-auto leading-relaxed">
            Sprout is more than a marketplace. We are a community of plant lovers dedicated to making plant care accessible, sustainable, and joyful for everyone.
          </p>
        </section>

        {/* Story */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl overflow-hidden h-96 bg-gray-100">
            <img 
              src="https://images.unsplash.com/photo-1536147116438-62679a5e01f2?q=80&w=800&auto=format&fit=crop" 
              alt="People planting" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-[var(--color-foreground)]">Our Story</h2>
            <p className="text-[var(--color-muted)] leading-relaxed">
              It started with a single dying fern in a small apartment. Frustrated by the lack of reliable plant care information and the high prices of healthy plants, we decided to build a platform where plant enthusiasts could connect directly.
            </p>
            <p className="text-[var(--color-muted)] leading-relaxed">
              Today, Sprout empowers thousands to buy, sell, and care for plants. With the introduction of our AI Plant Doctor, we are removing the guesswork from plant parenthood completely.
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="bg-[var(--color-surface)] rounded-3xl p-12">
          <h2 className="text-3xl font-bold text-center text-[var(--color-foreground)] mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
                <Users className="w-8 h-8 text-[var(--color-primary)]" />
              </div>
              <h3 className="text-xl font-bold mb-3">Community First</h3>
              <p className="text-[var(--color-muted)]">We believe in fostering connections between growers, collectors, and beginners.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
                <Target className="w-8 h-8 text-[var(--color-primary)]" />
              </div>
              <h3 className="text-xl font-bold mb-3">Accessibility</h3>
              <p className="text-[var(--color-muted)]">Plant care shouldn't be a luxury. We provide free AI tools to ensure everyone can succeed.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
                <Heart className="w-8 h-8 text-[var(--color-primary)]" />
              </div>
              <h3 className="text-xl font-bold mb-3">Sustainability</h3>
              <p className="text-[var(--color-muted)]">By supporting local propagation, we reduce the carbon footprint of the commercial plant trade.</p>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="text-center">
          <h2 className="text-3xl font-bold text-[var(--color-foreground)] mb-12">Meet the Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.name} className="flex flex-col items-center">
                <div className="w-40 h-40 rounded-full overflow-hidden mb-6 shadow-md border-4 border-white">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                <p className="text-[var(--color-primary)] font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
