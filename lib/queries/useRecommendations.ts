import { useMutation } from "@tanstack/react-query";
import { fetchRecommendations, AIPreferences, AIRefineOptions } from "../api/ai";

export function useRecommendations() {
  return useMutation({
    mutationFn: (params: { preferences: AIPreferences; refine?: AIRefineOptions }) =>
      fetchRecommendations(params),
  });
}
