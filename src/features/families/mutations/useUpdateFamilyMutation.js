import { useMutation, useQueryClient } from "@tanstack/react-query";
import { familyService } from "../services/familyService";
import { familiesKeys } from "../queries/familiesKeys";

export const useUpdateFamilyMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }) => familyService.updateFamily(id, data),
        onSuccess: (_, { id }) => {
            queryClient.invalidateQueries({ queryKey: familiesKeys.lists() });
            queryClient.invalidateQueries({ queryKey: familiesKeys.detail(id) });
        },
    });
};
