export const createNotificationModel = (raw = {}) => ({
    id: raw.id ?? null,
    type: raw.type ?? "",
    category: raw.category ?? "general",
    title: raw.title ?? "Notificación",
    message: raw.message ?? "",
    status: raw.status ?? null, // 'pending' | 'accepted' | 'rejected' | 'canceled' | null
    companyId: raw.companyId ?? null,
    companyName: raw.companyName ?? "",
    positionName: raw.positionName ?? "",
    invitedByName: raw.invitedByName ?? "",
    actionUrl: raw.actionUrl ?? null,
    isRead: Boolean(raw.isRead ?? false),
    readAt: raw.readAt ?? null,
    createdAt: raw.createdAt ?? null,
});
