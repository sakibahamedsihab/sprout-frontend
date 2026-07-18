import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePlant } from "../api/plants";

export const useDeletePlant = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deletePlant(id),
    onSuccess: (_, deletedId) => {
      // Invalidate specific plant and lists
      queryClient.removeQueries({ queryKey: ["plant", deletedId] });
      queryClient.invalidateQueries({ queryKey: ["plants"] });
      queryClient.invalidateQueries({ queryKey: ["minePlants"] });
    },
  });
};
