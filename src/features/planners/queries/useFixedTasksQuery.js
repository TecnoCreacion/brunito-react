import { useQuery } from "@tanstack/react-query";
import { plannersKeys } from "./plannersKeys";
import { plannerService } from "../services/plannerService";

export const useFixedTasksQuery = (userId) => {
    return useQuery({
        queryKey: plannersKeys.fixedTasksByUser(userId),
        queryFn: () => plannerService.getFixedTasks(userId),
        enabled: Boolean(userId),
    });
};
