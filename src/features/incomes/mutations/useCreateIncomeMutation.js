import { useMutation, useQueryClient } from "@tanstack/react-query";
import { expensesKeys } from "@/features/expenses/queries/expensesKeys";
import { incomeService } from "../services/incomeService";
import { incomesKeys } from "../queries/incomesKeys";

export const useCreateIncomeMutation = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload) => incomeService.createIncome(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: incomesKeys.all });
            queryClient.invalidateQueries({ queryKey: expensesKeys.all });
        },
    });
};
