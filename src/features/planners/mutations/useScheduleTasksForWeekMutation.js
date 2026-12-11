import { useMutation, useQueryClient } from "@tanstack/react-query";
import { plannerService } from "../services/plannerService";
import { plannersKeys } from "../queries/plannersKeys";

export const useScheduleTasksForWeekMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload) => plannerService.scheduleTasksForWeek(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: plannersKeys.lists() });
        },
    });
};
