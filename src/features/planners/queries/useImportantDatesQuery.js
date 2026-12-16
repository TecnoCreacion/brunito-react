import { useQuery } from "@tanstack/react-query";
import { plannersKeys } from "./plannersKeys";
import { plannerService } from "../services/plannerService";

export const useImportantDatesQuery = (userId) => {
    return useQuery({
        queryKey: plannersKeys.importantDates(Number(userId)),
        queryFn: () => plannerService.getImportantDates(),
        enabled: Boolean(userId),
        staleTime: 1000 * 60 * 30,
    });
};
