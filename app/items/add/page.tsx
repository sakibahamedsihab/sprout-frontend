import AddPlantForm from "@/components/plants/AddPlantForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "List a New Plant | Sprout",
  description: "Add a new plant listing to Sprout.",
};

export default function AddPlantPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold text-[var(--color-foreground)] mb-8">List a New Plant</h1>
      <AddPlantForm />
    </div>
  );
}
