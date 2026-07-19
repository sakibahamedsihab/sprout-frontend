import Link from "next/link";
import { Button } from "../ui/Button";
import { Heart, Sparkles, Droplets, Sun, ChevronRight } from "lucide-react";
import { apiFetch } from "@/lib/api/client";
import { useState } from "react";

export function RecommendationCard({ recommendation }: { recommendation: any }) {
  const { plant, rank, reason } = recommendation;
  const [isFavorited, setIsFavorited] = useState(false);

  const handleFavorite = async () => {
    try {
      await apiFetch("/api/interactions", {
        method: "POST",
        body: JSON.stringify({ plantId: plant._id, action: "favorite" })
      });
      setIsFavorited(true);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[var(--color-primary-light)]/20 hover:shadow-md transition-all flex flex-col md:flex-row relative">
      <div className="absolute top-4 left-4 bg-[var(--color-primary)] text-white font-bold w-8 h-8 rounded-full flex items-center justify-center z-10 shadow-md">
        #{rank}
      </div>
      
      <div className="md:w-1/3 h-64 md:h-auto relative bg-gray-100">
        <img src={plant.images[0]} alt={plant.title} className="w-full h-full object-cover" />
      </div>

      <div className="p-6 md:p-8 md:w-2/3 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-xs font-semibold text-[var(--color-primary)] uppercase tracking-wider">{plant.category}</span>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">{plant.title}</h3>
            <div className="text-lg font-semibold text-gray-600 mt-1">${plant.price}</div>
          </div>
          <button 
            onClick={handleFavorite}
            className={`p-2 rounded-full transition-colors ${isFavorited ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-gray-400 hover:text-red-500 hover:bg-red-50'}`}
          >
            <Heart className="w-5 h-5" fill={isFavorited ? "currentColor" : "none"} />
          </button>
        </div>

        <div className="bg-[var(--color-primary-light)]/10 border border-[var(--color-primary-light)]/30 rounded-xl p-4 mb-6 flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" />
          <p className="text-sm text-[var(--color-foreground)] leading-relaxed italic">
            "{reason}"
          </p>
        </div>

        <div className="flex gap-4 mb-6">
          <div className="flex items-center gap-1.5 text-xs font-medium text-gray-600 bg-gray-50 px-2.5 py-1.5 rounded-md">
            <Sun className="w-3.5 h-3.5 text-orange-500" /> {plant.care.light}
          </div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-gray-600 bg-gray-50 px-2.5 py-1.5 rounded-md">
            <Droplets className="w-3.5 h-3.5 text-blue-500" /> {plant.care.water}
          </div>
        </div>

        <div className="mt-auto pt-4 flex justify-end">
          <Link href={`/plants/${plant._id}`}>
            <Button variant="secondary" className="flex items-center text-sm">
              View Plant Details <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
