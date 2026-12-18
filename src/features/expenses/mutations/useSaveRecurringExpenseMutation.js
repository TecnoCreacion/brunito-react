import { useMutation, useQueryClient } from "@tanstack/react-query";
import { recurringExpenseService } from "../services/recurringExpenseService";
import { expensesKeys } from "../queries/expensesKeys";

export const useCreateRecurringExpenseMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (formData) => recurringExpenseService.create(formData),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: expensesKeys.recurringAll() });
        },
    });
};
