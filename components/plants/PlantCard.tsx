import Link from "next/link";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { StarRating } from "../ui/StarRating";
import { Button } from "../ui/Button";
import { PlantData } from "@/lib/api/plants";

interface PlantCardProps {
  plant: PlantData;
}

export function PlantCard({ plant }: PlantCardProps) {
  return (
    <Card className="flex flex-col h-full group">
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={plant.images[0] || "/placeholder-plant.png"}
          alt={plant.title}
          className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge className="bg-white/90 backdrop-blur-sm shadow-sm" variant="outline">
            {plant.category}
          </Badge>
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg text-[var(--color-foreground)] line-clamp-1" title={plant.title}>
            {plant.title}
          </h3>
          <span className="font-bold text-lg ml-3">${plant.price}</span>
        </div>
        
        <p className="text-[var(--color-muted)] text-sm mb-4 line-clamp-2 flex-grow">
          {plant.shortDescription}
        </p>

        <div className="flex items-center gap-2 mb-4">
          <StarRating rating={plant.ratingAvg} size={14} />
          <span className="text-xs text-[var(--color-muted)] font-medium">
            ({plant.reviewCount})
          </span>
        </div>

        <Link href={`/plants/${plant._id}`} className="mt-auto block">
          <Button variant="secondary" className="w-full">
            View Details
          </Button>
        </Link>
      </div>
    </Card>
  );
}
