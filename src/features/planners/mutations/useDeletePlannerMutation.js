import { useMutation, useQueryClient } from "@tanstack/react-query";
import { plannerService } from "../services/plannerService";
import { plannersKeys } from "../queries/plannersKeys";

export const useDeletePlannerMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id) => plannerService.deletePlanner(id),
        onSuccess: (_, id) => {
            queryClient.invalidateQueries({ queryKey: plannersKeys.lists() });
            if (id) {
                queryClient.removeQueries({ queryKey: plannersKeys.detail(id) });
            }
        },
    });
};
