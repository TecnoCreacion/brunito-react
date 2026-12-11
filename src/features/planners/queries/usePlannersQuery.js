import { useQuery } from "@tanstack/react-query";
import { plannersKeys } from "./plannersKeys";
import { plannerService } from "../services/plannerService";

export const usePlannersQuery = (userId, filters = {}) => {
    return useQuery({
        queryKey: plannersKeys.list(userId, filters),
        queryFn: () => plannerService.getPlanners(userId, filters),
        enabled: Boolean(userId),
    });
};
