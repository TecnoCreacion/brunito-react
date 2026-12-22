export const createNotificationModel = (raw = {}) => ({
    id: raw.id ?? null,
    type: raw.type ?? "",
    category: raw.category ?? "general",
    title: raw.title ?? "Notificación",
    message: raw.message ?? "",
    status: raw.status ?? null, // 'pending' | 'accepted' | 'rejected' | 'canceled' | null
    // Empresa
    companyId: raw.companyId ?? null,
    companyName: raw.companyName ?? "",
    positionName: raw.positionName ?? "",
    // Familia
    familyId: raw.familyId ?? null,
    familyName: raw.familyName ?? "",
    memberId: raw.memberId ?? null,
    relationshipLabel: raw.relationshipLabel ?? "",
    // Común
    invitedByName: raw.invitedByName ?? "",
    actionUrl: raw.actionUrl ?? null,
    actionLabel: raw.actionLabel ?? null,
    isRead: Boolean(raw.isRead ?? false),
    readAt: raw.readAt ?? null,
    createdAt: raw.createdAt ?? null,
});
