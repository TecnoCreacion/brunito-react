import { useQuery } from "@tanstack/react-query";
import { expensesKeys } from "./expensesKeys";
import { recurringExpenseService } from "../services/recurringExpenseService";

export const useRecurringExpenseHistoryQuery = (recurringId, options = {}) => {
    return useQuery({
        queryKey: expensesKeys.recurringHistory(recurringId),
        queryFn: () => recurringExpenseService.getHistory(recurringId),
        enabled: Boolean(recurringId),
        ...options,
    });
};
