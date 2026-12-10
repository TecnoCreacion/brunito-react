import { useMutation, useQueryClient } from "@tanstack/react-query";
import { debtService } from "../services/debtService";
import { debtsKeys } from "../queries/debtsKeys";

export const useUpdateDebtMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }) => debtService.updateDebt(id, data),
        onSuccess: (_, { id }) => {
            queryClient.invalidateQueries({ queryKey: debtsKeys.all });
            queryClient.invalidateQueries({ queryKey: debtsKeys.detail(id) });
        },
    });
};
