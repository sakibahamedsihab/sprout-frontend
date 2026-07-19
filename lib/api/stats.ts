import { apiFetch } from "./client";

export interface StatsResponse {
  totalUsers: number;
  totalPlants: number;
  totalOrders: number;
  totalReviews: number;
}

export async function fetchStats(): Promise<StatsResponse> {
  return apiFetch<StatsResponse>("/api/stats");
}
