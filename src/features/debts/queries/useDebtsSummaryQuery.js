import { useQuery } from "@tanstack/react-query";
import { debtsKeys } from "./debtsKeys";
import { debtService } from "../services/debtService";

export const useDebtsSummaryQuery = ({ companyId = null } = {}) => {
    const params = {
        ...(companyId ? { company_id: companyId } : {}),
    };

    return useQuery({
        queryKey: debtsKeys.summary(params),
        queryFn: () => debtService.getSummary(params),
    });
};
