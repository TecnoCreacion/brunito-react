import { useMutation, useQueryClient } from "@tanstack/react-query";
import { companyService } from "../services/companyService";
import { companiesKeys } from "../queries/companiesKeys";

export const useUpdateCompanyMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }) => companyService.updateCompany(id, data),
        onSuccess: (_, { id }) => {
            queryClient.invalidateQueries({ queryKey: companiesKeys.lists() });
            queryClient.invalidateQueries({ queryKey: companiesKeys.detail(id) });
        },
    });
};
