// src/features/companies/mutations/useDeletePositionMutation.js
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { companyService } from "../services/companyService";
import { companiesKeys } from "../queries/companiesKeys";

export const useDeletePositionMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ companyId, positionId }) => companyService.deletePosition(companyId, positionId),
        onSuccess: (_, { companyId }) => {
            queryClient.invalidateQueries({ queryKey: companiesKeys.detail(companyId) });
            queryClient.invalidateQueries({ queryKey: companiesKeys.lists() });
        },
    });
};
