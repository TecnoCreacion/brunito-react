import { useQuery } from "@tanstack/react-query";
import { expensesKeys } from "./expensesKeys";
import { expenseService } from "../services/expenseService";

export const useExpenseSummaryQuery = ({ companyId = null, startDate, endDate }) => {
    const filters = { companyId, startDate, endDate };

    return useQuery({
        queryKey: expensesKeys.summary(filters),
        queryFn: () => expenseService.getMonthlySummary(filters),
        enabled: Boolean(startDate && endDate),
    });
};
