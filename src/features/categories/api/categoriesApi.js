import { apiClient } from "@/config/axios";

export const categoriesApi = {
    getAll: (params = {}) => apiClient.get("/categories", { params }),
    getById: (id) => apiClient.get(`/categories/${id}`),
    create: (payload) => apiClient.post("/categories", payload),
    update: (id, payload) => apiClient.put(`/categories/${id}`, payload),
    delete: (id) => apiClient.delete(`/categories/${id}`),
};
