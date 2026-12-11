import { useQuery } from "@tanstack/react-query";
import { plannersKeys } from "./plannersKeys";
import { plannerService } from "../services/plannerService";

export const usePlannerTagsQuery = (userId) => {
    return useQuery({
        queryKey: plannersKeys.tagsByUser(userId),
        queryFn: () => plannerService.getTags(userId),
        enabled: Boolean(userId),
        staleTime: 1000 * 60 * 30,
    });
};
