import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchReviews } from "../api/reviews";

export const useReviews = (plantId: string) => {
  return useInfiniteQuery({
    queryKey: ["reviews", plantId],
    queryFn: ({ pageParam = 1 }) => fetchReviews(plantId, pageParam as number),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
    enabled: !!plantId,
  });
};
