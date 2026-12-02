import { useQuery } from "@tanstack/react-query";
import { expensesKeys } from "./expensesKeys";
import { expenseService } from "../services/expenseService";

export const useExpensesQuery = (filters = {}) => {
    return useQuery({
        queryKey: expensesKeys.list(filters),
        queryFn: () => expenseService.getExpenses(filters),
    });
};
