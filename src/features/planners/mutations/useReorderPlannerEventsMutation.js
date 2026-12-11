import { useMutation, useQueryClient } from "@tanstack/react-query";
import { plannerService } from "../services/plannerService";
import { plannersKeys } from "../queries/plannersKeys";

export const useReorderPlannerEventsMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ dateKey, orderedIds }) => plannerService.reorderEvents({ dateKey, orderedIds }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: plannersKeys.lists() });
        },
    });
};
