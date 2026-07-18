import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPlant, CreatePlantData } from "../api/plants";

export const useAddPlant = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreatePlantData) => createPlant(data),
    onSuccess: () => {
      // Invalidate the plants list and user's own plants
      queryClient.invalidateQueries({ queryKey: ["plants"] });
      queryClient.invalidateQueries({ queryKey: ["minePlants"] });
    },
  });
};
