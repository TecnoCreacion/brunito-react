import { useMutation, useQueryClient } from "@tanstack/react-query";
import { plannerService } from "../services/plannerService";
import { plannersKeys } from "../queries/plannersKeys";

export const useCreatePlannerMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (formData) => plannerService.createPlanner(formData),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: plannersKeys.lists() });
            queryClient.invalidateQueries({ queryKey: plannersKeys.tags() });
        },
    });
};
