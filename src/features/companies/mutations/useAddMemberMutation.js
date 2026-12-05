import { useMutation, useQueryClient } from "@tanstack/react-query";
import { companyService } from "../services/companyService";
import { companiesKeys } from "../queries/companiesKeys";

export const useAddMemberMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ companyId, data }) => companyService.addMember(companyId, data),
        onSuccess: (_, { companyId }) => {
            queryClient.invalidateQueries({ queryKey: companiesKeys.detail(companyId) });
            queryClient.invalidateQueries({ queryKey: companiesKeys.lists() });
        },
    });
};
