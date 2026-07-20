"use client";

import { usePlantDoctor } from "@/lib/queries/usePlantDoctor";
import { DoctorUpload } from "./DoctorUpload";
import { DoctorReport } from "./DoctorReport";
import { Button } from "../ui/Button";
import { RefreshCcw, Stethoscope } from "lucide-react";
import { ErrorState } from "../ui/ErrorState";

export function DoctorFlow() {
  const { mutate, data, isPending, isError, error, reset } = usePlantDoctor();

  const handleAnalyze = (file: File) => {
    mutate(file);
  };

  const handleStartOver = () => {
    reset();
  };

  if (isPending) {
    return (
      <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in">
        <div className="text-center">
          <div className="relative mb-6 mx-auto w-24 h-24">
            <div className="absolute inset-0 bg-[var(--color-primary-light)] rounded-full animate-ping opacity-20" />
            <div className="absolute inset-2 bg-[var(--color-primary)] rounded-full animate-pulse flex items-center justify-center shadow-lg">
              <Stethoscope className="w-10 h-10 text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Analyzing your plant...</h2>
          <p className="text-gray-500 mt-2 font-medium">Gemini is checking for diseases, pests, and deficiencies.</p>
        </div>
      </div>
    );
  }

  if (data?.report) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex justify-end max-w-3xl mx-auto">
          <Button variant="secondary" onClick={handleStartOver} className="bg-white hover:bg-gray-50 shadow-sm border-gray-200">
            <RefreshCcw className="w-4 h-4 mr-2" /> Diagnose Another Plant
          </Button>
        </div>
        <DoctorReport report={data.report} />
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      {isError && (
        <ErrorState 
          title="Analysis Failed" 
          message={error?.message?.includes("429") || error?.message?.includes("quota")
            ? "The AI service is temporarily rate-limited. Please wait a few seconds and try again."
            : error?.message || "Something went wrong. Are you logged in?"}
          onRetry={handleStartOver}
        />
      )}
      <DoctorUpload onAnalyze={handleAnalyze} isLoading={isPending} />
      
      <div className="mt-16 max-w-xl mx-auto">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Past Diagnoses</h3>
        <div className="bg-white rounded-xl border border-dashed border-gray-300 p-8 text-center text-gray-500">
          No past diagnoses found. Upload a plant photo above to start your first checkup!
        </div>
      </div>
    </div>
  );
}
