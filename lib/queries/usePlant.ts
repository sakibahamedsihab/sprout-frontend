import { useQuery } from "@tanstack/react-query";
import { fetchPlant } from "../api/plants";

export const usePlant = (id: string) => {
  return useQuery({
    queryKey: ["plant", id],
    queryFn: () => fetchPlant(id),
    enabled: !!id,
  });
};
