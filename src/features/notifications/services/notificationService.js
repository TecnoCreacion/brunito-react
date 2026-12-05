import { notificationApi } from "../api/notificationApi";
import { notificationAdapter } from "../adapters/notificationAdapter";

export const notificationService = {
    async getNotifications(limit = 30) {
        const { data } = await notificationApi.getNotifications({ limit });
        return notificationAdapter.toFrontendPayload(data);
    },

    async markAsRead(id) {
        const { data } = await notificationApi.markAsRead(id);
        return notificationAdapter.toFrontend(data?.data ?? data);
    },

    async markAllAsRead() {
        await notificationApi.markAllAsRead();
        return true;
    },

    async respondCompanyInvitation({ companyId, decision, reason = null }) {
        if (decision === "accept") {
            const { data } = await notificationApi.acceptCompanyInvitation(companyId);
            return data;
        }
        const { data } = await notificationApi.rejectCompanyInvitation(companyId, reason ? { reason } : {});
        return data;
    },
};
