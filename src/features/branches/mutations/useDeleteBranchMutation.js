import { useMutation, useQueryClient } from "@tanstack/react-query";
import { branchService } from "../services/branchService";
import { branchesKeys } from "../queries/branchesKeys";

export const useDeleteBranchMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ companyId, branchId }) => branchService.deleteBranch(companyId, branchId),
        onSuccess: (_, { companyId }) => {
            queryClient.invalidateQueries({ queryKey: branchesKeys.byCompany(companyId) });
            queryClient.invalidateQueries({ queryKey: ["companies"] });
        },
    });
};
