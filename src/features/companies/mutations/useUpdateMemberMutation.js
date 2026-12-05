import { useMutation, useQueryClient } from "@tanstack/react-query";
import { companyService } from "../services/companyService";
import { companiesKeys } from "../queries/companiesKeys";

export const useUpdateMemberMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ companyId, userId, data }) => companyService.updateMember(companyId, userId, data),
        onSuccess: (_, { companyId }) => {
            queryClient.invalidateQueries({ queryKey: companiesKeys.detail(companyId) });
        },
    });
};
