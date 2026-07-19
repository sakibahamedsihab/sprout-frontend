import { Metadata } from "next";
import { DoctorFlow } from "@/components/ai/DoctorFlow";

export const metadata: Metadata = {
  title: "AI Plant Doctor | Sprout",
  description: "Diagnose plant issues instantly using Gemini AI.",
};

export default function PlantDoctorPage() {
  return (
    <div className="bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-gray-50/90 min-h-[calc(100vh-73px)] py-16 bg-blend-overlay">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-foreground)] mb-4">Plant Doctor</h1>
          <p className="text-lg text-[var(--color-muted)] max-w-2xl mx-auto">
            Upload a photo of your sick plant. Our AI botanist will identify the species, diagnose the issue, and provide a treatment plan.
          </p>
        </div>
        <DoctorFlow />
      </div>
    </div>
  );
}
