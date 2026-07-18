import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchPlants, FetchPlantsParams } from "../api/plants";

export const usePlants = (params: Omit<FetchPlantsParams, "page">) => {
  return useInfiniteQuery({
    queryKey: ["plants", params],
    queryFn: ({ pageParam = 1 }) => fetchPlants({ ...params, page: pageParam as number }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
  });
};
