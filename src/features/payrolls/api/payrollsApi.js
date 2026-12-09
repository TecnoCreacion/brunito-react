import { apiClient } from "@/config/axios";

export const payrollsApi = {
    getParameters: (params = {}) => apiClient.get("/hr/parameters", { params }),
    getPeriods: (companyId) => apiClient.get(`/companies/${companyId}/payrolls`),
    getPeriodById: (companyId, periodId) => apiClient.get(`/companies/${companyId}/payrolls/${periodId}`),
    generatePeriod: (companyId, payload) => apiClient.post(`/companies/${companyId}/payrolls`, payload),
    updateSlip: (companyId, periodId, slipId, payload) => apiClient.put(`/companies/${companyId}/payrolls/${periodId}/slips/${slipId}`, payload),
    approvePeriod: (companyId, periodId) => apiClient.post(`/companies/${companyId}/payrolls/${periodId}/approve`),
    payPeriod: (companyId, periodId, payload = {}) => apiClient.post(`/companies/${companyId}/payrolls/${periodId}/pay`, payload),
};
