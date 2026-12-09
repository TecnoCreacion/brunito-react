import { useMutation, useQueryClient } from "@tanstack/react-query";
import { branchService } from "../services/branchService";
import { branchesKeys } from "../queries/branchesKeys";

export const useRemoveBranchStaffMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ companyId, branchId, userId }) => branchService.removeStaff(companyId, branchId, userId),
        onSuccess: (_, { companyId }) => {
            queryClient.invalidateQueries({ queryKey: branchesKeys.byCompany(companyId) });
        },
    });
};
