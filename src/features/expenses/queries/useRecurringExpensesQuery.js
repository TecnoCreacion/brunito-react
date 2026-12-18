import { useQuery } from "@tanstack/react-query";
import { expensesKeys } from "./expensesKeys";
import { recurringExpenseService } from "../services/recurringExpenseService";

export const useRecurringExpensesQuery = (params = {}, options = {}) => {
    return useQuery({
        queryKey: expensesKeys.recurringList(params),
        queryFn: () => recurringExpenseService.getAll(params),
        ...options,
    });
};
