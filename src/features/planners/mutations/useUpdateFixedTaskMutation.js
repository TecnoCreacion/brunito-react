import { useMutation, useQueryClient } from "@tanstack/react-query";
import { plannerService } from "../services/plannerService";
import { plannersKeys } from "../queries/plannersKeys";

export const useUpdateFixedTaskMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }) => plannerService.updateFixedTask(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: plannersKeys.fixedTasks() });
            queryClient.invalidateQueries({ queryKey: plannersKeys.tags() });
        },
    });
};
