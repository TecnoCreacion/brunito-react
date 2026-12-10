import { apiClient } from "@/config/axios";

export const debtsApi = {
    getDebts: (params = {}) => apiClient.get("/debts", { params }),
    searchDebts: (payload = {}) => apiClient.post("/debts/search", payload),
    getSummary: (params = {}) => apiClient.get("/debts/summary", { params }),
    simulateDebt: (payload) => apiClient.post("/debts/simulate", payload),
    getDebtById: (id) => apiClient.get(`/debts/${id}`),
    createDebt: (payload) => apiClient.post("/debts", payload),
    updateDebt: (id, payload) => apiClient.put(`/debts/${id}`, payload),
    deleteDebt: (id) => apiClient.delete(`/debts/${id}`),
    registerPayment: (debtId, payload) => apiClient.post(`/debts/${debtId}/payments`, payload),

    getInstallments: (params = {}) => apiClient.get("/installments", { params }),
    payInstallment: (installmentId, payload) => apiClient.post(`/installments/${installmentId}/pay`, payload),
};
