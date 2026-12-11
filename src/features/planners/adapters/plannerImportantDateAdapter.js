import { createPlannerImportantDateModel } from "../models/plannerImportantDateModel";

export const plannerImportantDateAdapter = {
    toFrontend: (raw) => {
        if (!raw) return null;
        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;

        return createPlannerImportantDateModel({
            id: entity.id,
            userId: entity.user_id ?? entity.userId ?? null,
            title: entity.title ?? "",
            description: entity.description ?? "",
            category: entity.category ?? "birthday",
            month: entity.month ?? 1,
            day: entity.day ?? 1,
            originYear: entity.origin_year ?? entity.originYear ?? null,
            color: entity.color ?? "danger",
            isAnnual: entity.is_annual ?? entity.isAnnual ?? true,
        });
    },

    toFrontendList: (rawList) => {
        const items = Array.isArray(rawList) ? rawList : (rawList?.data ?? []);
        return items.map((item) => plannerImportantDateAdapter.toFrontend(item)).filter(Boolean);
    },

    toBackend: (formData) => ({
        title: String(formData.title || "").trim(),
        description: formData.description ? String(formData.description).trim() : null,
        category: formData.category || "birthday",
        month: Number(formData.month),
        day: Number(formData.day),
        origin_year: formData.originYear ? Number(formData.originYear) : null,
        color: formData.color || "danger",
        is_annual: Boolean(formData.isAnnual ?? true),
    }),
};
