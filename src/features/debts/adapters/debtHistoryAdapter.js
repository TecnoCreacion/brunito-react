import { createDebtHistoryModel } from "../models/debtHistoryModel";

export const debtHistoryAdapter = {
    toFrontend: (raw) => {
        if (!raw) return null;

        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;

        return createDebtHistoryModel({
            id: entity.id ?? null,
            debtId: entity.debt_id ?? null,
            userId: entity.user_id ?? null,
            eventType: entity.event_type ?? "updated",
            description: entity.description ?? "",
            previousTotal: entity.previous_total,
            newTotal: entity.new_total,
            previousPaidAmount: entity.previous_paid_amount ?? 0,
            newPaidAmount: entity.new_paid_amount ?? 0,
            changes: entity.changes ?? null,
            user: entity.user
                ? {
                      id: entity.user.id,
                      name: entity.user.name,
                  }
                : null,
            createdAt: entity.created_at ?? null,
        });
    },

    toFrontendList: (rawList) => {
        const items = Array.isArray(rawList) ? rawList : (rawList?.data ?? []);
        return items.map((item) => debtHistoryAdapter.toFrontend(item)).filter(Boolean);
    },
};
