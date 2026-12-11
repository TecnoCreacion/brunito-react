import { useMutation, useQueryClient } from "@tanstack/react-query";
import { plannerService } from "../services/plannerService";
import { plannersKeys } from "../queries/plannersKeys";

export const useDeletePlannerTagMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id) => plannerService.deleteTag(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: plannersKeys.tags() });
            queryClient.invalidateQueries({ queryKey: plannersKeys.lists() });
            queryClient.invalidateQueries({ queryKey: plannersKeys.fixedTasks() });
        },
    });
};
