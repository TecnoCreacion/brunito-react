import { apiClient } from "@/config/axios";

export const clientsApi = {
    getAll: (params = {}) => apiClient.get("/clients", { params }),
    search: (payload = {}) => apiClient.post("/clients/search", payload),
    getById: (id) => apiClient.get(`/clients/${id}`),
    create: (payload) => apiClient.post("/clients", payload),
    update: (id, payload) => apiClient.put(`/clients/${id}`, payload),
    delete: (id) => apiClient.delete(`/clients/${id}`),
};
