import { useMutation, useQueryClient } from "@tanstack/react-query";
import { familyService } from "../services/familyService";
import { familiesKeys } from "../queries/familiesKeys";

export const useDeleteFamilyFiliationMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ familyId, filiationId }) => familyService.deleteFiliation(familyId, filiationId),
        onSuccess: (_, { familyId }) => {
            queryClient.invalidateQueries({ queryKey: familiesKeys.detail(familyId) });
        },
    });
};
