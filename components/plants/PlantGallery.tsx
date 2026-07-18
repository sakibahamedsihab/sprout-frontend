"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../ui/Button";
import { cn } from "@/lib/utils";

interface PlantGalleryProps {
  images: string[];
  title: string;
}

export function PlantGallery({ images, title }: PlantGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="aspect-square bg-gray-100 flex items-center justify-center rounded-xl border">
        <span className="text-gray-400">No image available</span>
      </div>
    );
  }

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square overflow-hidden rounded-xl border border-[var(--color-border)] bg-gray-50 group">
        <img
          src={images[currentIndex]}
          alt={`${title} - image ${currentIndex + 1}`}
          className="object-cover w-full h-full transition-opacity duration-300"
        />
        
        {images.length > 1 && (
          <>
            <div className="absolute inset-y-0 left-2 flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                variant="secondary"
                size="sm"
                className="w-10 h-10 rounded-full p-0 shadow-md bg-white/80 backdrop-blur hover:bg-white"
                onClick={handlePrevious}
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5 text-gray-800" />
              </Button>
            </div>
            
            <div className="absolute inset-y-0 right-2 flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                variant="secondary"
                size="sm"
                className="w-10 h-10 rounded-full p-0 shadow-md bg-white/80 backdrop-blur hover:bg-white"
                onClick={handleNext}
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5 text-gray-800" />
              </Button>
            </div>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={cn(
                "relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                currentIndex === idx
                  ? "border-[var(--color-primary)]"
                  : "border-transparent opacity-70 hover:opacity-100"
              )}
            >
              <img
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                className="object-cover w-full h-full"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
