import { useMutation, useQueryClient } from "@tanstack/react-query";
import { debtService } from "../services/debtService";
import { debtsKeys } from "../queries/debtsKeys";

export const useCreateDebtMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (formData) => debtService.createDebt(formData),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: debtsKeys.all });
        },
    });
};
