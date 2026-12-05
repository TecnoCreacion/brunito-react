import { useQuery } from "@tanstack/react-query";
import { companiesKeys } from "./companiesKeys";
import { companyService } from "../services/companyService";

export const useCompanyDetailQuery = (companyId) => {
    return useQuery({
        queryKey: companiesKeys.detail(companyId),
        queryFn: () => companyService.getCompanyById(companyId),
        enabled: Boolean(companyId),
    });
};
