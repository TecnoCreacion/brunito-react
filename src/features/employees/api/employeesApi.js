import { apiClient } from "@/config/axios";

export const employeesApi = {
    getByCompany: (companyId, params = {}) => apiClient.get(`/companies/${companyId}/employees`, { params }),
    getById: (companyId, employeeId) => apiClient.get(`/companies/${companyId}/employees/${employeeId}`),
    create: (companyId, payload) => apiClient.post(`/companies/${companyId}/employees`, payload),
    update: (companyId, employeeId, payload) => apiClient.put(`/companies/${companyId}/employees/${employeeId}`, payload),
    delete: (companyId, employeeId) => apiClient.delete(`/companies/${companyId}/employees/${employeeId}`),
};
