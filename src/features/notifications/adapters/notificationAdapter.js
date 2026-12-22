import { createNotificationModel } from "../models/notificationModel";

export const notificationAdapter = {
    toFrontend(raw) {
        if (!raw) return null;
        const payload = raw.data ?? {};

        return createNotificationModel({
            id: raw.id,
            type: raw.type,
            category: payload.category ?? "general",
            title: payload.title ?? "Notificación",
            message: payload.message ?? "",
            status: payload.status ?? null,
            companyId: payload.company_id ?? null,
            companyName: payload.company_name ?? "",
            positionName: payload.position_name ?? "",
            familyId: payload.family_id ?? null,
            familyName: payload.family_name ?? "",
            memberId: payload.member_id ?? null,
            relationshipLabel: payload.relationship_label ?? "",
            invitedByName: payload.invited_by_name ?? "",
            actionUrl: payload.action_url ?? null,
            actionLabel: payload.action_label ?? null,
            isRead: Boolean(raw.read_at),
            readAt: raw.read_at ?? null,
            createdAt: raw.created_at ?? null,
        });
    },

    toFrontendPayload(rawResponse) {
        const container = rawResponse?.data ?? rawResponse ?? {};
        const rawItems = Array.isArray(container.items) ? container.items : [];
        const rawPending = Array.isArray(container.pending_actions) ? container.pending_actions : [];

        return {
            items: rawItems.map((item) => notificationAdapter.toFrontend(item)).filter(Boolean),
            unreadCount: Number(container.unread_count ?? 0),
            pendingActions: rawPending.map((item) => notificationAdapter.toFrontend(item)).filter(Boolean),
        };
    },
};
