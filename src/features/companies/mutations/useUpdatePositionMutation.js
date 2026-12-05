import { useMutation, useQueryClient } from "@tanstack/react-query";
import { companyService } from "../services/companyService";
import { companiesKeys } from "../queries/companiesKeys";

export const useUpdatePositionMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ companyId, positionId, data }) => companyService.updatePosition(companyId, positionId, data),
        onSuccess: (_, { companyId }) => {
            queryClient.invalidateQueries({ queryKey: companiesKeys.detail(companyId) });
        },
    });
};
