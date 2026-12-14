import { expenseApi } from "../api/expenseApi";
import { expenseAdapter } from "../adapters/expenseAdapter";
import { monthlySummaryAdapter } from "../adapters/monthlySummaryAdapter";
import { annualPerformanceAdapter } from "../adapters/annualPerformanceAdapter";

export const expenseService = {
    async getExpenses(filters = {}) {
        const { data } = await expenseApi.getExpenses(filters);
        const rawList = data?.data?.data ?? data?.data ?? [];
        return expenseAdapter.toFrontendList(rawList);
    },

    async getMonthlySummary({ companyId = null, startDate, endDate }) {
        const { data } = await expenseApi.getMonthlySummary({
            ...(companyId ? { company_id: companyId } : {}),
            start_date: startDate,
            end_date: endDate,
        });
        return monthlySummaryAdapter.toFrontend(data?.data ?? data);
    },

    async getAnnualPerformance({ year, companyId = null }) {
        const { data } = await expenseApi.getAnnualPerformance({
            year,
            ...(companyId ? { company_id: companyId } : {}),
        });
        return annualPerformanceAdapter.toFrontend(data?.data ?? data);
    },

    async createExpense(formData) {
        const payload = expenseAdapter.toBackend(formData);
        const { data } = await expenseApi.createExpense(payload);
        return expenseAdapter.toFrontend(data?.data ?? data);
    },

    async updateExpense(id, formData) {
        const payload = expenseAdapter.toBackend(formData);
        const { data } = await expenseApi.updateExpense(id, payload);
        return expenseAdapter.toFrontend(data?.data ?? data);
    },

    async deleteExpense(id) {
        const { data } = await expenseApi.deleteExpense(id);
        return data?.data ?? data;
    },
};
