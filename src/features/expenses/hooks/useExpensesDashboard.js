import { useState, useMemo } from "react";
import { useAuth } from "@/shared/contexts/AuthContext";
import { useIncomesQuery, useCreateIncomeMutation, useUpdateIncomeMutation, useDeleteIncomeMutation } from "@/features/incomes";
import { ANNUAL_PERIOD_VALUE, FINANCE_MONTHS } from "../constants/expenseConstants";
import { useExpensesQuery } from "../queries/useExpensesQuery";
import { useExpenseSummaryQuery } from "../queries/useExpenseSummaryQuery";
import { useAnnualExpensesQuery } from "../queries/useAnnualExpensesQuery";
import { useCreateExpenseMutation } from "../mutations/useCreateExpenseMutation";
import { useUpdateExpenseMutation } from "../mutations/useUpdateExpenseMutation";
import { useDeleteExpenseMutation } from "../mutations/useDeleteExpenseMutation";
import { useCategoriesQuery } from "@/features/categories";

export const useExpensesDashboard = () => {
    const { user } = useAuth();
    const userCompanies = useMemo(() => (Array.isArray(user?.companies) ? user.companies : []), [user]);
    const hasCompanies = userCompanies.length > 0;

    const now = new Date();
    const [selectedYear, setSelectedYear] = useState(now.getFullYear());
    const [selectedMonth, setSelectedMonth] = useState(ANNUAL_PERIOD_VALUE); // Predeterminado: Anual (0)
    const [selectedCompanyId, setSelectedCompanyId] = useState(null);
    const [flowFilter, setFlowFilter] = useState("all");

    const [expenseModalState, setExpenseModalState] = useState({ isOpen: false, editingItem: null });
    const [incomeModalState, setIncomeModalState] = useState({ isOpen: false, editingItem: null });
    const [itemToDelete, setItemToDelete] = useState(null);

    const categoryParams = {
        ...(selectedCompanyId !== null ? { company_id: selectedCompanyId } : {}),
        type: "expense",
    };

    const { data: categories = [], isLoading: isLoadingCategories } = useCategoriesQuery(categoryParams);

    const isAnnualView = selectedMonth === ANNUAL_PERIOD_VALUE;
    const activeCompanyId = hasCompanies ? selectedCompanyId : null;
    const activeCompany = userCompanies.find((c) => c.id === activeCompanyId) ?? null;
    const contextLabel = activeCompany ? activeCompany.name : "Personal";
    const comparisonCompany = activeCompany ?? userCompanies[0] ?? null;

    const periodLabel = useMemo(() => {
        if (isAnnualView) return `Año ${selectedYear}`;
        const monthObj = FINANCE_MONTHS.find((m) => m.value === selectedMonth);
        return `${monthObj?.label || ""} ${selectedYear}`;
    }, [isAnnualView, selectedMonth, selectedYear]);

    const { startDate, endDate } = useMemo(() => {
        if (isAnnualView) {
            return {
                startDate: `${selectedYear}-01-01`,
                endDate: `${selectedYear}-12-31`,
            };
        }

        const paddedMonth = String(selectedMonth).padStart(2, "0");
        const lastDay = new Date(selectedYear, selectedMonth, 0).getDate();
        return {
            startDate: `${selectedYear}-${paddedMonth}-01`,
            endDate: `${selectedYear}-${paddedMonth}-${String(lastDay).padStart(2, "0")}`,
        };
    }, [isAnnualView, selectedYear, selectedMonth]);

    const periodFilters = useMemo(
        () => ({
            ...(activeCompanyId ? { company_id: activeCompanyId } : {}),
            start_date: startDate,
            end_date: endDate,
        }),
        [activeCompanyId, startDate, endDate],
    );

    const expensesQuery = useExpensesQuery(periodFilters);
    const incomesQuery = useIncomesQuery(periodFilters);
    const summaryQuery = useExpenseSummaryQuery({ companyId: activeCompanyId, startDate, endDate });
    const annualQuery = useAnnualExpensesQuery({
        year: selectedYear,
        companyId: activeCompanyId ?? (hasCompanies ? userCompanies[0].id : null),
    });

    const movements = useMemo(() => {
        const expenses = expensesQuery.data ?? [];
        const incomes = incomesQuery.data ?? [];

        return [...expenses, ...incomes].sort((a, b) => {
            const dateTimeA = `${a.movementDate || ""} ${a.movementTime || "00:00"}`;
            const dateTimeB = `${b.movementDate || ""} ${b.movementTime || "00:00"}`;
            const diff = dateTimeB.localeCompare(dateTimeA);
            if (diff !== 0) return diff;
            return Number(b.id || 0) - Number(a.id || 0);
        });
    }, [expensesQuery.data, incomesQuery.data]);

    const filteredMovements = useMemo(() => {
        if (flowFilter === "all") return movements;
        return movements.filter((item) => item.flowType === flowFilter);
    }, [movements, flowFilter]);

    const createExpenseMutation = useCreateExpenseMutation();
    const updateExpenseMutation = useUpdateExpenseMutation();
    const deleteExpenseMutation = useDeleteExpenseMutation();

    const createIncomeMutation = useCreateIncomeMutation();
    const updateIncomeMutation = useUpdateIncomeMutation();
    const deleteIncomeMutation = useDeleteIncomeMutation();

    const openCreateExpense = () => setExpenseModalState({ isOpen: true, editingItem: null });
    const openCreateIncome = () => setIncomeModalState({ isOpen: true, editingItem: null });
    const closeExpenseModal = () => setExpenseModalState({ isOpen: false, editingItem: null });
    const closeIncomeModal = () => setIncomeModalState({ isOpen: false, editingItem: null });

    const openEditMovement = (movement) => {
        if (movement.flowType === "income") {
            setIncomeModalState({ isOpen: true, editingItem: movement });
        } else {
            setExpenseModalState({ isOpen: true, editingItem: movement });
        }
    };

    const confirmDeleteMovement = async () => {
        if (!itemToDelete) return;
        if (itemToDelete.flowType === "income") {
            await deleteIncomeMutation.mutateAsync(itemToDelete.id);
        } else {
            await deleteExpenseMutation.mutateAsync(itemToDelete.id);
        }
        setItemToDelete(null);
    };

    return {
        userCompanies,
        categories,
        isLoadingCategories,
        hasCompanies,
        contextLabel,
        comparisonCompany,
        isAnnualView,
        periodLabel,
        selectedYear,
        setSelectedYear,
        selectedMonth,
        setSelectedMonth,
        selectedCompanyId: activeCompanyId,
        setSelectedCompanyId,
        flowFilter,
        setFlowFilter,
        movements,
        filteredMovements,
        isLoadingMovements: expensesQuery.isLoading || incomesQuery.isLoading,
        summary: summaryQuery.data,
        isLoadingSummary: summaryQuery.isLoading,
        annualSeries: annualQuery.data ?? [],
        isLoadingAnnual: annualQuery.isLoading,
        expenseModalState,
        openCreateExpense,
        closeExpenseModal,
        incomeModalState,
        openCreateIncome,
        closeIncomeModal,
        openEditMovement,
        itemToDelete,
        setItemToDelete,
        confirmDeleteMovement,
        saveExpense: expenseModalState.editingItem ? updateExpenseMutation.mutateAsync : createExpenseMutation.mutateAsync,
        isSavingExpense: createExpenseMutation.isPending || updateExpenseMutation.isPending,
        saveIncome: incomeModalState.editingItem ? updateIncomeMutation.mutateAsync : createIncomeMutation.mutateAsync,
        isSavingIncome: createIncomeMutation.isPending || updateIncomeMutation.isPending,
        isDeletingMovement: deleteExpenseMutation.isPending || deleteIncomeMutation.isPending,
    };
};
