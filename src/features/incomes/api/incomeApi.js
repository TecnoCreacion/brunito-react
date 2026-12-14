import { apiClient } from "@/config/axios";

export const incomeApi = {
    getIncomes: (params = {}) => apiClient.get("/incomes", { params }),
    createIncome: (payload) => apiClient.post("/incomes", payload),
    updateIncome: (id, payload) => apiClient.put(`/incomes/${id}`, payload),
    deleteIncome: (id) => apiClient.delete(`/incomes/${id}`),
};
