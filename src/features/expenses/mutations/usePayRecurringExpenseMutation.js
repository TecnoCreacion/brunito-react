import { useMutation, useQueryClient } from "@tanstack/react-query";
import { incomesKeys } from "@/features/incomes/queries/incomesKeys";
import { recurringExpenseService } from "../services/recurringExpenseService";
import { expensesKeys } from "../queries/expensesKeys";

export const usePayRecurringExpenseMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, paymentForm }) => recurringExpenseService.pay({ id, paymentForm }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: incomesKeys.all });
            queryClient.invalidateQueries({ queryKey: expensesKeys.all });
        },
    });
};
