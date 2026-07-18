import { Metadata } from "next";
import { ExploreClient } from "@/components/explore/ExploreClient";

export const metadata: Metadata = {
  title: "Explore | Sprout",
  description: "Browse our collection of beautiful plants.",
};

export default function ExplorePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--color-foreground)] mb-2">Explore Plants</h1>
        <p className="text-[var(--color-muted)]">Find the perfect green companion for your space.</p>
      </div>
      <ExploreClient />
    </div>
  );
}
