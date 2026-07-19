import { apiFetch } from "./client";

export interface AIPreferences {
  light: string;
  experience: string;
  petSafe: boolean;
  maxPrice: number;
  category?: string;
}

export interface AIRefineOptions {
  cheaper?: boolean;
  lowerMaintenance?: boolean;
}

export interface RecommendationResult {
  success: boolean;
  recommendations: Array<{
    plantId: string;
    rank: number;
    reason: string;
    plant: any;
  }>;
}

export const fetchRecommendations = async (params: { preferences: AIPreferences, refine?: AIRefineOptions }): Promise<RecommendationResult> => {
  return apiFetch<RecommendationResult>("/api/ai/recommendations", {
    method: "POST",
    body: JSON.stringify(params),
  });
};

export interface DoctorReport {
  speciesGuess: string;
  confidence: "High" | "Medium" | "Low";
  issues: Array<{
    name: string;
    severity: "mild" | "moderate" | "severe";
    description: string;
  }>;
  careRecommendations: string[];
  overallHealth: "Healthy" | "Needs Attention" | "Critical";
}

export interface DoctorResponse {
  success: boolean;
  report: DoctorReport;
}

export const analyzePlant = async (file: File): Promise<DoctorResponse> => {
  const formData = new FormData();
  formData.append("image", file);

  return apiFetch<DoctorResponse>("/api/ai/plant-doctor", {
    method: "POST",
    body: formData,
  });
};
