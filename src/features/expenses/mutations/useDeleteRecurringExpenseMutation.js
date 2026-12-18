import { useMutation, useQueryClient } from "@tanstack/react-query";
import { recurringExpenseService } from "../services/recurringExpenseService";
import { expensesKeys } from "../queries/expensesKeys";

export const useDeleteRecurringExpenseMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id) => recurringExpenseService.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: expensesKeys.recurringAll() });
        },
    });
};
