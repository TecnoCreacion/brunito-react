import { useQuery } from "@tanstack/react-query";
import { companiesKeys } from "./companiesKeys";
import { companyService } from "../services/companyService";

export const usePermissionsCatalogQuery = () => {
    return useQuery({
        queryKey: companiesKeys.permissionsCatalog(),
        queryFn: () => companyService.getPermissionsCatalog(),
        staleTime: 1000 * 60 * 30, // Catálogo estático en sesión (30 min)
    });
};
