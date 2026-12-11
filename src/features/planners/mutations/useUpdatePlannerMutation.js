import { useMutation, useQueryClient } from "@tanstack/react-query";
import { plannerService } from "../services/plannerService";
import { plannersKeys } from "../queries/plannersKeys";

export const useUpdatePlannerMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }) => plannerService.updatePlanner(id, data),
        onSuccess: (_, { id }) => {
            queryClient.invalidateQueries({ queryKey: plannersKeys.lists() });
            queryClient.invalidateQueries({ queryKey: plannersKeys.tags() });
            if (id) {
                queryClient.invalidateQueries({ queryKey: plannersKeys.detail(id) });
            }
        },
    });
};
