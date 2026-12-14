import { useQuery } from "@tanstack/react-query";
import { incomeService } from "../services/incomeService";
import { incomesKeys } from "./incomesKeys";

export const useIncomesQuery = (filters = {}) => {
    return useQuery({
        queryKey: incomesKeys.list(filters),
        queryFn: () => incomeService.getIncomes(filters),
    });
};
