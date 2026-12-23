import { apiClient } from "@/config/axios";

export const servicesApi = {
    getAll: (params = {}) => apiClient.get("/service-orders", { params }),
    search: (payload = {}) => apiClient.post("/service-orders/search", payload),
    getById: (id) => apiClient.get(`/service-orders/${id}`),
    create: (payload) => apiClient.post("/service-orders", payload),
    update: (id, payload) => apiClient.put(`/service-orders/${id}`, payload),
    delete: (id) => apiClient.delete(`/service-orders/${id}`),
};
