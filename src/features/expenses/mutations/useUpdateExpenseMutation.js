import { useMutation, useQueryClient } from "@tanstack/react-query";
import { expenseService } from "../services/expenseService";
import { expensesKeys } from "../queries/expensesKeys";

export const useUpdateExpenseMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }) => expenseService.updateExpense(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: expensesKeys.all });
        },
    });
};
