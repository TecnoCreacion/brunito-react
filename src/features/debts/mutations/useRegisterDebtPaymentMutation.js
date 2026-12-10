import { useMutation, useQueryClient } from "@tanstack/react-query";
import { debtService } from "../services/debtService";
import { debtsKeys } from "../queries/debtsKeys";

export const useRegisterDebtPaymentMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload) => debtService.registerPayment(payload),
        onSuccess: (_, { debtId }) => {
            queryClient.invalidateQueries({ queryKey: debtsKeys.all });
            queryClient.invalidateQueries({ queryKey: debtsKeys.detail(debtId) });
            queryClient.invalidateQueries({ queryKey: ["expenses"] });
        },
    });
};
