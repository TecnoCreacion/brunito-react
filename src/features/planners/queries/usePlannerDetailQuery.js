import { useQuery } from "@tanstack/react-query";
import { plannersKeys } from "./plannersKeys";
import { plannerService } from "../services/plannerService";

export const usePlannerDetailQuery = (plannerId) => {
    return useQuery({
        queryKey: plannersKeys.detail(plannerId),
        queryFn: () => plannerService.getPlannerById(plannerId),
        enabled: Boolean(plannerId),
    });
};
