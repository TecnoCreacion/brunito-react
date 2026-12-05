import { useMutation, useQueryClient } from "@tanstack/react-query";
import { companyService } from "../services/companyService";
import { companiesKeys } from "../queries/companiesKeys";

export const useCreateCompanyMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (formData) => companyService.createCompany(formData),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: companiesKeys.lists() });
        },
    });
};
