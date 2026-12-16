import { useMutation, useQueryClient } from "@tanstack/react-query";
import { familyService } from "../services/familyService";
import { familiesKeys } from "../queries/familiesKeys";

export const useCreateFamilyUnionMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ familyId, data }) => familyService.createUnion(familyId, data),
        onSuccess: (_, { familyId }) => {
            queryClient.invalidateQueries({ queryKey: familiesKeys.detail(familyId) });
        },
    });
};
