import { useMutation, useQueryClient } from "@tanstack/react-query";
import { debtService } from "../services/debtService";
import { debtsKeys } from "../queries/debtsKeys";

export const usePayInstallmentMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload) => debtService.payInstallment(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: debtsKeys.all });
            queryClient.invalidateQueries({ queryKey: ["expenses"] });
        },
    });
};
