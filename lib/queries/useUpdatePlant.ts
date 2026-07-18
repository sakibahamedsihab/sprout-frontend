import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updatePlant, UpdatePlantData } from "../api/plants";

export const useUpdatePlant = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdatePlantData }) => updatePlant(id, data),
    onSuccess: (updatedPlant, { id }) => {
      // Invalidate the specific plant and any lists
      queryClient.invalidateQueries({ queryKey: ["plant", id] });
      queryClient.invalidateQueries({ queryKey: ["plants"] });
      queryClient.invalidateQueries({ queryKey: ["minePlants"] });
    },
  });
};
