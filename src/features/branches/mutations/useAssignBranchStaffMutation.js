import { useMutation, useQueryClient } from "@tanstack/react-query";
import { branchService } from "../services/branchService";
import { branchesKeys } from "../queries/branchesKeys";

export const useAssignBranchStaffMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ companyId, branchId, data }) => branchService.assignStaff(companyId, branchId, data),
        onSuccess: (_, { companyId }) => {
            queryClient.invalidateQueries({ queryKey: branchesKeys.byCompany(companyId) });
        },
    });
};
