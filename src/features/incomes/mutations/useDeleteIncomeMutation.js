import { useMutation, useQueryClient } from "@tanstack/react-query";
import { expensesKeys } from "@/features/expenses/queries/expensesKeys";
import { incomeService } from "../services/incomeService";
import { incomesKeys } from "../queries/incomesKeys";

export const useDeleteIncomeMutation = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id) => incomeService.deleteIncome(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: incomesKeys.all });
            queryClient.invalidateQueries({ queryKey: expensesKeys.all });
        },
    });
};
