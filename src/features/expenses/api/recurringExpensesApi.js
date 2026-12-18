import { apiClient } from "@/config/axios";

const getRequestConfig = (payload) => (payload instanceof FormData ? { headers: { "Content-Type": "multipart/form-data" } } : {});

export const recurringExpensesApi = {
    getAll: (params = {}) => apiClient.get("/recurring-expenses", { params }),
    getById: (id) => apiClient.get(`/recurring-expenses/${id}`),
    create: (payload) => apiClient.post("/recurring-expenses", payload),
    update: (id, payload) => apiClient.put(`/recurring-expenses/${id}`, payload),
    delete: (id) => apiClient.delete(`/recurring-expenses/${id}`),
    pay: (id, payload) => apiClient.post(`/recurring-expenses/${id}/pay`, payload, getRequestConfig(payload)),
    getHistory: (id) => apiClient.get(`/recurring-expenses/${id}/history`),
};
