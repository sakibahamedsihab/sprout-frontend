import { useMutation } from "@tanstack/react-query";
import { analyzePlant } from "../api/ai";

export function usePlantDoctor() {
  return useMutation({
    mutationFn: (file: File) => analyzePlant(file),
  });
}
