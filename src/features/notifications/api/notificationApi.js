import { apiClient } from "@/config/axios";

export const notificationApi = {
    getNotifications: (params = {}) => apiClient.get("/notifications", { params }),
    markAsRead: (id) => apiClient.post(`/notifications/${id}/read`),
    markAllAsRead: () => apiClient.post("/notifications/read-all"),
    acceptCompanyInvitation: (companyId) => apiClient.post(`/companies/${companyId}/invitations/accept`),
    rejectCompanyInvitation: (companyId, payload = {}) => apiClient.post(`/companies/${companyId}/invitations/reject`, payload),
};
