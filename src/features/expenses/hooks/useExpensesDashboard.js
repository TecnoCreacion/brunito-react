import { useState, useMemo } from "react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useExpensesQuery } from "../queries/useExpensesQuery";
import { useExpenseSummaryQuery } from "../queries/useExpenseSummaryQuery";
import { useAnnualExpensesQuery } from "../queries/useAnnualExpensesQuery";
import { useCreateExpenseMutation } from "../mutations/useCreateExpenseMutation";
import { useUpdateExpenseMutation } from "../mutations/useUpdateExpenseMutation";
import { useDeleteExpenseMutation } from "../mutations/useDeleteExpenseMutation";

export const useExpensesDashboard = () => {
    const { user } = useAuth();
    const userCompanies = useMemo(() => (Array.isArray(user?.companies) ? user.companies : []), [user]);
    const hasCompanies = userCompanies.length > 0;

    const now = new Date();
    const [selectedYear, setSelectedYear] = useState(now.getFullYear());
    const [selectedMonth, setSelectedMonth] = useState(now.getMonth() + 1); // 1 - 12
    const [selectedCompanyId, setSelectedCompanyId] = useState(null); // null = Personal

    const activeCompanyId = hasCompanies ? selectedCompanyId : null;

    const { startDate, endDate } = useMemo(() => {
        const paddedMonth = String(selectedMonth).padStart(2, "0");
        const lastDay = new Date(selectedYear, selectedMonth, 0).getDate();
        return {
            startDate: `${selectedYear}-${paddedMonth}-01`,
            endDate: `${selectedYear}-${paddedMonth}-${String(lastDay).padStart(2, "0")}`,
        };
    }, [selectedYear, selectedMonth]);

    const expensesQuery = useExpensesQuery({
        ...(activeCompanyId ? { company_id: activeCompanyId } : {}),
    });

    const summaryQuery = useExpenseSummaryQuery({
        companyId: activeCompanyId,
        startDate,
        endDate,
    });

    // Para el gráfico anual, si tiene empresas enviamos la activa (o la primera) para comparar Personal vs Empresa
    const comparisonCompanyId = activeCompanyId ?? (hasCompanies ? userCompanies[0].id : null);

    const annualQuery = useAnnualExpensesQuery({
        year: selectedYear,
        companyId: comparisonCompanyId,
    });

    const createMutation = useCreateExpenseMutation();
    const updateMutation = useUpdateExpenseMutation();
    const deleteMutation = useDeleteExpenseMutation();

    return {
        userCompanies,
        hasCompanies,
        selectedYear,
        setSelectedYear,
        selectedMonth,
        setSelectedMonth,
        selectedCompanyId: activeCompanyId,
        setSelectedCompanyId,
        expenses: expensesQuery.data ?? [],
        isLoadingExpenses: expensesQuery.isLoading,
        summary: summaryQuery.data,
        isLoadingSummary: summaryQuery.isLoading,
        annualSeries: annualQuery.data ?? [],
        isLoadingAnnual: annualQuery.isLoading,
        createExpense: createMutation.mutateAsync,
        updateExpense: updateMutation.mutateAsync,
        deleteExpense: deleteMutation.mutateAsync,
        isSaving: createMutation.isPending || updateMutation.isPending,
        isDeleting: deleteMutation.isPending,
    };
};
