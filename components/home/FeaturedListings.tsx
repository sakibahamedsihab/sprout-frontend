"use client";

import { usePlants } from "@/lib/queries/usePlants";
import { PlantCard } from "../plants/PlantCard";
import { SkeletonCard } from "../plants/SkeletonCard";
import { Button } from "../ui/Button";
import { ArrowRight } from "lucide-react";
import { ErrorState } from "../ui/ErrorState";
import Link from "next/link";

export function FeaturedListings() {
  const { data, isLoading, isError } = usePlants({ sort: "rating", limit: 4 });

  const plants = data?.pages[0]?.data || [];

  return (
    <section className="py-20 bg-[var(--color-background)]">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-[var(--color-foreground)] mb-2">Featured Listings</h2>
            <p className="text-[var(--color-muted)]">Discover our top-rated plants loved by the community.</p>
          </div>
          <Link href="/explore?sort=rating" className="hidden sm:block">
            <Button variant="ghost" className="text-[var(--color-primary)] hover:text-[var(--color-primary-dark)] hover:bg-[var(--color-primary-light)]/10">
              View all <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        {isError && (
          <div className="py-12"><ErrorState message="Failed to load featured plants." /></div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
            : plants.map((plant) => <PlantCard key={plant._id} plant={plant} />)}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link href="/explore?sort=rating">
            <Button variant="secondary" className="w-full">
              View all top rated
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
