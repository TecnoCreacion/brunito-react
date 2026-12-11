import { useMutation, useQueryClient } from "@tanstack/react-query";
import { plannerService } from "../services/plannerService";
import { plannersKeys } from "../queries/plannersKeys";

export const useCreateFixedTaskMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (formData) => plannerService.createFixedTask(formData),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: plannersKeys.fixedTasks() });
            queryClient.invalidateQueries({ queryKey: plannersKeys.tags() });
        },
    });
};
