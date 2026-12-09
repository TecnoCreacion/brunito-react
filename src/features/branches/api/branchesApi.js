import { apiClient } from "@/config/axios";

export const branchesApi = {
    // Sucursales por empresa
    getByCompany: (companyId) => apiClient.get(`/companies/${companyId}/branches`),
    getById: (companyId, branchId) => apiClient.get(`/companies/${companyId}/branches/${branchId}`),
    create: (companyId, payload) => apiClient.post(`/companies/${companyId}/branches`, payload),
    update: (companyId, branchId, payload) => apiClient.put(`/companies/${companyId}/branches/${branchId}`, payload),
    delete: (companyId, branchId) => apiClient.delete(`/companies/${companyId}/branches/${branchId}`),

    // Personal asignado a sucursal
    assignStaff: (companyId, branchId, payload) => apiClient.post(`/companies/${companyId}/branches/${branchId}/staff`, payload),
    removeStaff: (companyId, branchId, userId) => apiClient.delete(`/companies/${companyId}/branches/${branchId}/staff/${userId}`),

    // Tiendas (internas de empresa o comercios)
    getStores: (params = {}) => apiClient.get("/stores", { params }),
    createStore: (payload) => apiClient.post("/stores", payload),
};
