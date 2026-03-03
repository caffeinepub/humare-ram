import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Registration } from "../backend";
import { useActor } from "./useActor";

export function useGetAllRegistrations() {
  const { actor, isFetching } = useActor();

  return useQuery<Registration[]>({
    queryKey: ["registrations"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllRegistrations();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRegister() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      name,
      email,
      whatsappNumber,
    }: {
      name: string;
      email: string;
      whatsappNumber: string;
    }) => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.register(name, email, whatsappNumber);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["registrations"] });
    },
  });
}
