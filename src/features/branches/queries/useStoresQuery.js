import { useQuery } from "@tanstack/react-query";
import { branchesKeys } from "./branchesKeys";
import { branchService } from "../services/branchService";

export const useStoresQuery = (companyId) => {
    return useQuery({
        queryKey: branchesKeys.storesByCompany(companyId),
        queryFn: () => branchService.getCompanyStores(companyId),
        enabled: Boolean(companyId),
    });
};
