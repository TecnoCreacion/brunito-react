import { useMutation, useQueryClient } from "@tanstack/react-query";
import { incomesKeys } from "@/features/incomes/queries/incomesKeys";
import { expenseService } from "../services/expenseService";
import { expensesKeys } from "../queries/expensesKeys";

export const useDeleteExpenseMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id) => expenseService.deleteExpense(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: incomesKeys.all });
            queryClient.invalidateQueries({ queryKey: expensesKeys.all });
        },
    });
};
