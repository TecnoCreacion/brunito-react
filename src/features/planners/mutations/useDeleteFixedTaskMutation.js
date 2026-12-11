import { useMutation, useQueryClient } from "@tanstack/react-query";
import { plannerService } from "../services/plannerService";
import { plannersKeys } from "../queries/plannersKeys";

export const useDeleteFixedTaskMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id) => plannerService.deleteFixedTask(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: plannersKeys.fixedTasks() });
        },
    });
};
