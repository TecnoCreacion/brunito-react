import { useMutation, useQueryClient } from "@tanstack/react-query";
import { familyService } from "../services/familyService";
import { familiesKeys } from "../queries/familiesKeys";
import { plannersKeys } from "@/features/planners/queries/plannersKeys";

export const useAddFamilyMemberMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ familyId, data }) => familyService.addMember(familyId, data),
        onSuccess: (_, { familyId }) => {
            queryClient.invalidateQueries({ queryKey: familiesKeys.detail(familyId) });
            queryClient.invalidateQueries({ queryKey: familiesKeys.lists() });
            queryClient.invalidateQueries({ queryKey: plannersKeys.importantDatesAll() });
        },
    });
};
