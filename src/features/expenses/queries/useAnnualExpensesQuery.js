import { useQuery } from "@tanstack/react-query";
import { expensesKeys } from "./expensesKeys";
import { expenseService } from "../services/expenseService";

export const useAnnualExpensesQuery = ({ year, companyId = null }) => {
    const filters = { year, companyId };

    return useQuery({
        queryKey: expensesKeys.annual(filters),
        queryFn: () => expenseService.getAnnualPerformance(filters),
        enabled: Boolean(year),
    });
};
