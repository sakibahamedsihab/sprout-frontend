import { apiFetch } from "./client";

export interface PlantData {
  _id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  category: "indoor" | "outdoor" | "succulent" | "rare";
  care: {
    water: string;
    sunlight: string;
    difficulty: "easy" | "medium" | "hard";
  };
  images: string[];
  location: string;
  sellerId: string;
  ratingAvg: number;
  reviewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedPlants {
  data: PlantData[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface FetchPlantsParams {
  q?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  light?: string;
  sort?: string;
  page?: number;
  limit?: number;
}

export const fetchPlants = async (params: FetchPlantsParams = {}): Promise<PaginatedPlants> => {
  const searchParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      searchParams.append(key, String(value));
    }
  });

  const queryString = searchParams.toString();
  const endpoint = queryString ? `/api/plants?${queryString}` : "/api/plants";
  
  return apiFetch<PaginatedPlants>(endpoint);
};

export const fetchPlant = async (id: string): Promise<PlantData> => {
  return apiFetch<PlantData>(`/api/plants/${id}`);
};

export const fetchMinePlants = async (): Promise<PlantData[]> => {
  return apiFetch<PlantData[]>("/api/plants/mine");
};

// Types for creating/updating
export type CreatePlantData = Omit<PlantData, "_id" | "sellerId" | "ratingAvg" | "reviewCount" | "createdAt" | "updatedAt">;
export type UpdatePlantData = Partial<CreatePlantData>;

export const createPlant = async (data: CreatePlantData): Promise<PlantData> => {
  return apiFetch<PlantData>("/api/plants", {
    method: "POST",
    body: JSON.stringify(data),
  });
};

export const updatePlant = async (id: string, data: UpdatePlantData): Promise<PlantData> => {
  return apiFetch<PlantData>(`/api/plants/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
};

export const deletePlant = async (id: string): Promise<{ message: string }> => {
  return apiFetch<{ message: string }>(`/api/plants/${id}`, {
    method: "DELETE",
  });
};
