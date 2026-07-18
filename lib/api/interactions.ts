import { apiFetch } from "./client";

export interface CreateInteractionData {
  action: "view" | "favorite" | "click";
  plantId?: string;
  metadata?: Record<string, any>;
}

export const logInteraction = async (data: CreateInteractionData): Promise<void> => {
  // Fire and forget, or return the promise
  return apiFetch<void>("/api/interactions", {
    method: "POST",
    body: JSON.stringify(data),
  });
};
