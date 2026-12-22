import { apiClient } from "@/config/axios";

export const notificationsApi = {
    getNotifications: (params = {}) => apiClient.get("/notifications", { params }),
    markAsRead: (id) => apiClient.post(`/notifications/${id}/read`),
    markAllAsRead: () => apiClient.post("/notifications/read-all"),

    acceptCompanyInvitation: (companyId) => apiClient.post(`/companies/${companyId}/invitations/accept`),
    rejectCompanyInvitation: (companyId, payload = {}) => apiClient.post(`/companies/${companyId}/invitations/reject`, payload),

    acceptFamilyInvitation: (familyId) => apiClient.post(`/families/${familyId}/invitations/accept`),
    rejectFamilyInvitation: (familyId, payload = {}) => apiClient.post(`/families/${familyId}/invitations/reject`, payload),

    getComposeOptions: () => apiClient.get("/notifications/compose-options"),
    sendNotification: (payload) => apiClient.post("/notifications/send", payload),
};
