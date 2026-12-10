import { useMutation, useQueryClient } from "@tanstack/react-query";
import { debtService } from "../services/debtService";
import { debtsKeys } from "../queries/debtsKeys";

export const useDeleteDebtMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id) => debtService.deleteDebt(id),
        onSuccess: (_, id) => {
            queryClient.invalidateQueries({ queryKey: debtsKeys.all });
            queryClient.removeQueries({ queryKey: debtsKeys.detail(id) });
        },
    });
};
