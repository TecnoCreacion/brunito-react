import { useMutation, useQueryClient } from "@tanstack/react-query";
import { familyService } from "../services/familyService";
import { familiesKeys } from "../queries/familiesKeys";

export const useCreateFamilyMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (formData) => familyService.createFamily(formData),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: familiesKeys.lists() });
        },
    });
};
