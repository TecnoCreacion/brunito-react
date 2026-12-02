import { expenseApi } from "../api/expenseApi";
import { adaptExpenseFromApi, adaptMonthlySummaryFromApi, adaptAnnualPerformanceFromApi } from "../adapters/expenseAdapter";

export const expenseService = {
    async getExpenses(filters = {}) {
        const { data } = await expenseApi.getExpenses(filters);
        const rawList = data?.data?.data ?? data?.data ?? [];
        return Array.isArray(rawList) ? rawList.map(adaptExpenseFromApi) : [];
    },

    async getMonthlySummary({ companyId = null, startDate, endDate }) {
        const { data } = await expenseApi.getMonthlySummary({
            ...(companyId ? { company_id: companyId } : {}),
            start_date: startDate,
            end_date: endDate,
        });
        return adaptMonthlySummaryFromApi(data?.data ?? data);
    },

    async getAnnualPerformance({ year, companyId = null }) {
        const { data } = await expenseApi.getAnnualPerformance({
            year,
            ...(companyId ? { company_id: companyId } : {}),
        });
        return adaptAnnualPerformanceFromApi(data?.data ?? data);
    },

    async createExpense(formData) {
        const { data } = await expenseApi.createExpense(formData);
        return adaptExpenseFromApi(data?.data ?? data);
    },

    async updateExpense(id, formData) {
        const { data } = await expenseApi.updateExpense(id, formData);
        return adaptExpenseFromApi(data?.data ?? data);
    },

    async deleteExpense(id) {
        const { data } = await expenseApi.deleteExpense(id);
        return data?.data ?? data;
    },
};
