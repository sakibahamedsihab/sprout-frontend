import { Metadata } from "next";
import { PlantDetailClient } from "@/components/plants/PlantDetailClient";

export const metadata: Metadata = {
  title: "Plant Details | Sprout",
  description: "View details about this beautiful plant.",
};

export default async function PlantPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <PlantDetailClient plantId={resolvedParams.id} />
    </div>
  );
}
