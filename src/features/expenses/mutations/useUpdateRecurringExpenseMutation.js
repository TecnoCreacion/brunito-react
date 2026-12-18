import { useMutation, useQueryClient } from "@tanstack/react-query";
import { recurringExpenseService } from "../services/recurringExpenseService";
import { expensesKeys } from "../queries/expensesKeys";

export const useUpdateRecurringExpenseMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }) => recurringExpenseService.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: expensesKeys.recurringAll() });
        },
    });
};
