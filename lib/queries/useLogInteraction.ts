import { useMutation } from "@tanstack/react-query";
import { logInteraction, CreateInteractionData } from "../api/interactions";

export const useLogInteraction = () => {
  return useMutation({
    mutationFn: (data: CreateInteractionData) => logInteraction(data),
    // Fire and forget, no invalidation needed
  });
};
