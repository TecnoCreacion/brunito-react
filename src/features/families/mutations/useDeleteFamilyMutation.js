import { useMutation, useQueryClient } from "@tanstack/react-query";
import { familyService } from "../services/familyService";
import { familiesKeys } from "../queries/familiesKeys";

export const useDeleteFamilyMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id) => familyService.deleteFamily(id),
        onSuccess: (_, id) => {
            queryClient.invalidateQueries({ queryKey: familiesKeys.lists() });
            queryClient.removeQueries({ queryKey: familiesKeys.detail(id) });
        },
    });
};
