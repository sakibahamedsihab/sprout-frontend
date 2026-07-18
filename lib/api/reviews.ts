import { apiFetch } from "./client";

export interface ReviewData {
  _id: string;
  plantId: string;
  userId: string;
  rating: number;
  comment?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedReviews {
  data: ReviewData[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export const fetchReviews = async (plantId: string, page = 1, limit = 10): Promise<PaginatedReviews> => {
  return apiFetch<PaginatedReviews>(`/api/plants/${plantId}/reviews?page=${page}&limit=${limit}`);
};

export interface CreateReviewData {
  rating: number;
  comment?: string;
}

export const createReview = async (plantId: string, data: CreateReviewData): Promise<ReviewData> => {
  return apiFetch<ReviewData>(`/api/plants/${plantId}/reviews`, {
    method: "POST",
    body: JSON.stringify(data),
  });
};
