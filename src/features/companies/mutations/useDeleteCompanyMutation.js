import { useMutation, useQueryClient } from "@tanstack/react-query";
import { companyService } from "../services/companyService";
import { companiesKeys } from "../queries/companiesKeys";

export const useDeleteCompanyMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id) => companyService.deleteCompany(id),
        onSuccess: (_, id) => {
            queryClient.invalidateQueries({ queryKey: companiesKeys.lists() });
            queryClient.removeQueries({ queryKey: companiesKeys.detail(id) });
        },
    });
};
