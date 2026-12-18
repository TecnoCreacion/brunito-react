import { useMutation, useQueryClient } from "@tanstack/react-query";
import { incomesKeys } from "@/features/incomes/queries/incomesKeys";
import { expenseService } from "../services/expenseService";
import { expensesKeys } from "../queries/expensesKeys";

export const useUpdateExpenseMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }) => expenseService.updateExpense(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: incomesKeys.all });
            queryClient.invalidateQueries({ queryKey: expensesKeys.all });
        },
    });
};
