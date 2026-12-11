import { useMutation, useQueryClient } from "@tanstack/react-query";
import { plannerService } from "../services/plannerService";
import { plannersKeys } from "../queries/plannersKeys";

export const useCreatePlannerTagMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (formData) => plannerService.createTag(formData),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: plannersKeys.tags() });
        },
    });
};
