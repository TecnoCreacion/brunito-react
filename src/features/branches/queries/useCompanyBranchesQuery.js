import { useQuery } from "@tanstack/react-query";
import { branchesKeys } from "./branchesKeys";
import { branchService } from "../services/branchService";

export const useCompanyBranchesQuery = (companyId) => {
    return useQuery({
        queryKey: branchesKeys.byCompany(companyId),
        queryFn: () => branchService.getBranchesByCompany(companyId),
        enabled: Boolean(companyId),
    });
};
