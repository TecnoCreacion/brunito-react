import { useMutation, useQueryClient } from "@tanstack/react-query";
import { branchService } from "../services/branchService";
import { branchesKeys } from "../queries/branchesKeys";

export const useUpdateBranchMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ companyId, branchId, data }) => branchService.updateBranch(companyId, branchId, data),
        onSuccess: (_, { companyId }) => {
            queryClient.invalidateQueries({ queryKey: branchesKeys.byCompany(companyId) });
            queryClient.invalidateQueries({ queryKey: ["companies"] });
        },
    });
};
