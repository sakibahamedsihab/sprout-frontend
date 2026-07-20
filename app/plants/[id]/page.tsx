import { Metadata } from "next";
import { PlantDetailClient } from "@/components/plants/PlantDetailClient";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/plants/${resolvedParams.id}`);
    if (!res.ok) throw new Error("Failed to fetch");
    const data = await res.json();
    return {
      title: `${data.data.title} | Sprout`,
      description: data.data.shortDescription,
    };
  } catch (error) {
    return {
      title: "Plant Not Found | Sprout",
      description: "This plant could not be found.",
    };
  }
}

export default async function PlantPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <PlantDetailClient plantId={resolvedParams.id} />
    </div>
  );
}
