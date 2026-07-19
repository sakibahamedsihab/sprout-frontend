"use client";

import { useState } from "react";
import { useRecommendations } from "@/lib/queries/useRecommendations";
import { MatchmakerQuiz } from "./MatchmakerQuiz";
import { RecommendationCard } from "./RecommendationCard";
import { AIPreferences, AIRefineOptions } from "@/lib/api/ai";
import { Button } from "../ui/Button";
import { RefreshCcw, SlidersHorizontal, Loader2 } from "lucide-react";

export function MatchmakerFlow() {
  const [preferences, setPreferences] = useState<AIPreferences | null>(null);
  const [refine, setRefine] = useState<AIRefineOptions>({});
  
  const { mutate, data, isPending, reset } = useRecommendations();

  const handleQuizSubmit = (prefs: AIPreferences) => {
    setPreferences(prefs);
    mutate({ preferences: prefs, refine });
  };

  const handleRefine = (key: keyof AIRefineOptions) => {
    if (!preferences) return;
    const newRefine = { ...refine, [key]: !refine[key] };
    setRefine(newRefine);
    mutate({ preferences, refine: newRefine });
  };

  const handleStartOver = () => {
    setPreferences(null);
    setRefine({});
    reset();
  };

  if (!preferences) {
    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        <MatchmakerQuiz onSubmit={handleQuizSubmit} isLoading={isPending} />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
          <SlidersHorizontal className="w-4 h-4" /> Refine Results:
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => handleRefine("cheaper")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition-colors ${refine.cheaper ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]' : 'bg-white text-gray-600 border-gray-300 hover:border-gray-400'}`}
          >
            Cheaper
          </button>
          <button 
            onClick={() => handleRefine("lowerMaintenance")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition-colors ${refine.lowerMaintenance ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]' : 'bg-white text-gray-600 border-gray-300 hover:border-gray-400'}`}
          >
            Lower maintenance
          </button>
        </div>
        <Button variant="ghost" size="sm" onClick={handleStartOver} disabled={isPending}>
          <RefreshCcw className="w-4 h-4 mr-2" /> Start Over
        </Button>
      </div>

      {isPending ? (
        <div className="py-32 flex flex-col items-center justify-center space-y-6">
          <div className="relative">
            <Loader2 className="w-16 h-16 text-[var(--color-primary-light)] animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-[var(--color-primary)] animate-pulse" />
            </div>
          </div>
          <div className="text-center">
            <h3 className="text-xl font-bold text-gray-900">Consulting the AI Botanist...</h3>
            <p className="text-gray-500 mt-2">Matching your space with thousands of healthy plants.</p>
          </div>
        </div>
      ) : data?.recommendations?.length ? (
        <div className="space-y-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[var(--color-foreground)]">Your Perfect Matches</h2>
            <p className="text-[var(--color-muted)] mt-2">Hand-picked by Gemini based on your unique lifestyle.</p>
          </div>
          <div className="space-y-6">
            {data.recommendations.map((rec) => (
              <RecommendationCard key={rec.plantId} recommendation={rec} />
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-24 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Leaf className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">No perfect matches found.</h3>
          <p className="text-gray-500 mb-8">Try broadening your preferences or increasing your budget.</p>
          <Button onClick={handleStartOver}>Retake Quiz</Button>
        </div>
      )}
    </div>
  );
}

// Temporary imports for the loader component
import { Sparkles, Leaf } from "lucide-react";
