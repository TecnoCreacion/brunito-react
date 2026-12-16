import { notificationsApi } from "../api/notificationsApi";
import { notificationAdapter } from "../adapters/notificationAdapter";

export const notificationService = {
    async getNotifications(limit = 30) {
        const { data } = await notificationsApi.getNotifications({ limit });
        return notificationAdapter.toFrontendPayload(data);
    },

    async markAsRead(id) {
        const { data } = await notificationsApi.markAsRead(id);
        return notificationAdapter.toFrontend(data?.data ?? data);
    },

    async markAllAsRead() {
        await notificationsApi.markAllAsRead();
        return true;
    },

    async respondCompanyInvitation({ companyId, decision, reason = null }) {
        if (decision === "accept") {
            const { data } = await notificationsApi.acceptCompanyInvitation(companyId);
            return data;
        }
        const { data } = await notificationsApi.rejectCompanyInvitation(companyId, reason ? { reason } : {});
        return data;
    },

    // En notificationService.js (agregar método)
    async respondFamilyInvitation({ familyId, decision, reason = null }) {
        if (decision === "accept") {
            const { data } = await notificationsApi.acceptFamilyInvitation(familyId);
            return data;
        }
        const { data } = await notificationsApi.rejectFamilyInvitation(familyId, reason ? { reason } : {});
        return data;
    },
};
