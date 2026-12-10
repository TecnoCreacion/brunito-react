import { useQuery } from "@tanstack/react-query";
import { debtsKeys } from "./debtsKeys";
import { debtService } from "../services/debtService";

export const useDebtDetailQuery = (debtId) => {
    return useQuery({
        queryKey: debtsKeys.detail(debtId),
        queryFn: () => debtService.getDebtById(debtId),
        enabled: Boolean(debtId),
    });
};
