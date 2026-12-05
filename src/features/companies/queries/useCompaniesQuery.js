import { useQuery } from "@tanstack/react-query";
import { companiesKeys } from "./companiesKeys";
import { companyService } from "../services/companyService";

export const useCompaniesQuery = () => {
    return useQuery({
        queryKey: companiesKeys.lists(),
        queryFn: () => companyService.getCompanies(),
    });
};
