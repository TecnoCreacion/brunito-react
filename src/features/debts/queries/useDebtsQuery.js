import { useQuery } from "@tanstack/react-query";
import { debtsKeys } from "./debtsKeys";
import { debtService } from "../services/debtService";

export const useDebtsQuery = ({ companyId = null, status = "" } = {}) => {
    const params = {
        ...(companyId ? { company_id: companyId } : {}),
        ...(status ? { status } : {}),
    };

    return useQuery({
        queryKey: debtsKeys.list(params),
        queryFn: () => debtService.getDebts(params),
    });
};
