import { apiClient } from "@/config/axios";

export const expenseApi = {
    // Egresos y Rendimiento Consolidado
    getExpenses: (params = {}) => apiClient.get("/expenses", { params }),
    searchExpenses: (payload = {}) => apiClient.post("/expenses/search", payload),
    getMonthlySummary: (params = {}) => apiClient.get("/expenses/summary", { params }),
    getAnnualPerformance: (params = {}) => apiClient.get("/expenses/annual-performance", { params }),
    createExpense: (payload) => apiClient.post("/expenses", payload),
    updateExpense: (id, payload) => apiClient.put(`/expenses/${id}`, payload),
    deleteExpense: (id) => apiClient.delete(`/expenses/${id}`),
};
