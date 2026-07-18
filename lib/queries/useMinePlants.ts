import { useQuery } from "@tanstack/react-query";
import { fetchMinePlants } from "../api/plants";

export const useMinePlants = () => {
  return useQuery({
    queryKey: ["minePlants"],
    queryFn: fetchMinePlants,
  });
};
