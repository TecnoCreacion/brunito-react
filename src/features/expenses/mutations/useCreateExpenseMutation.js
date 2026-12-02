import { useMutation, useQueryClient } from "@tanstack/react-query";
import { expenseService } from "../services/expenseService";
import { expensesKeys } from "../queries/expensesKeys";

export const useCreateExpenseMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload) => expenseService.createExpense(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: expensesKeys.all });
        },
    });
};
