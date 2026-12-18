import { useQuery } from "@tanstack/react-query";
import { debtsKeys } from "./debtsKeys";
import { debtService } from "../services/debtService";

export const useDebtHistoryQuery = (debtId, options = {}) => {
    return useQuery({
        queryKey: debtsKeys.history(debtId),
        queryFn: () => debtService.getDebtHistory(debtId),
        enabled: Boolean(debtId),
        ...options,
    });
};
