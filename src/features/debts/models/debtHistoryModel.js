export const createDebtHistoryModel = (data = {}) => ({
    id: data.id ?? null,
    debtId: data.debtId ?? null,
    userId: data.userId ?? null,
    eventType: data.eventType ?? "updated",
    description: data.description ?? "",
    previousTotal: data.previousTotal !== null && data.previousTotal !== undefined ? Number(data.previousTotal) : null,
    newTotal: data.newTotal !== null && data.newTotal !== undefined ? Number(data.newTotal) : null,
    previousPaidAmount: data.previousPaidAmount !== null && data.previousPaidAmount !== undefined ? Number(data.previousPaidAmount) : 0,
    newPaidAmount: data.newPaidAmount !== null && data.newPaidAmount !== undefined ? Number(data.newPaidAmount) : 0,
    changes: data.changes && typeof data.changes === "object" ? data.changes : null,
    user: data.user ?? null,
    createdAt: data.createdAt ?? null,
});
