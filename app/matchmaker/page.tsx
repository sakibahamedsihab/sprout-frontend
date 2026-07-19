import { Metadata } from "next";
import { MatchmakerFlow } from "@/components/ai/MatchmakerFlow";

export const metadata: Metadata = {
  title: "Plant Matchmaker | Sprout",
  description: "Find your perfect plant match using Gemini AI.",
};

export default function MatchmakerPage() {
  return (
    <div className="bg-gray-50 min-h-[calc(100vh-73px)] py-16">
      <div className="container mx-auto px-4">
        <MatchmakerFlow />
      </div>
    </div>
  );
}
