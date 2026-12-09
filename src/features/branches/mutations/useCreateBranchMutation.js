import { useMutation, useQueryClient } from "@tanstack/react-query";
import { branchService } from "../services/branchService";
import { branchesKeys } from "../queries/branchesKeys";

export const useCreateBranchMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ companyId, data }) => branchService.createBranch(companyId, data),
        onSuccess: (_, { companyId }) => {
            queryClient.invalidateQueries({ queryKey: branchesKeys.byCompany(companyId) });
            queryClient.invalidateQueries({ queryKey: ["companies"] });
        },
    });
};
