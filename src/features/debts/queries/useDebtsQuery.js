import { useQuery } from "@tanstack/react-query";
import { debtsKeys } from "./debtsKeys";
import { debtService } from "../services/debtService";

export const useDebtsQuery = ({ companyId = null, status = "", direction = "" } = {}) => {
    const params = {
        ...(companyId ? { company_id: companyId } : {}),
        ...(status ? { status } : {}),
        ...(direction ? { direction } : {}),
    };

    return useQuery({
        queryKey: debtsKeys.list(params),
        queryFn: () => debtService.getDebts(params),
    });
};
