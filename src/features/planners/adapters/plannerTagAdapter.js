import { createPlannerTagModel } from "../models/plannerTagModel";

export const plannerTagAdapter = {
    toFrontend: (raw) => {
        if (!raw) return null;

        if (typeof raw === "string") {
            const clean = raw.trim();
            return clean ? createPlannerTagModel({ id: clean.toLowerCase(), name: clean, color: "primary" }) : null;
        }

        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;
        const cleanName = String(entity.name ?? "").trim();
        if (!cleanName) return null;

        return createPlannerTagModel({
            id: entity.id ?? cleanName.toLowerCase(),
            userId: entity.user_id ?? null,
            name: cleanName,
            color: entity.color || "primary",
            status: Boolean(entity.status ?? true),
        });
    },

    toFrontendList: (rawList) => {
        const items = Array.isArray(rawList) ? rawList : (rawList?.data ?? []);
        return items.map((item) => plannerTagAdapter.toFrontend(item)).filter(Boolean);
    },

    toBackend: (formData) => ({
        name: String(formData.name ?? "").trim(),
        color: formData.color || "primary",
        ...(formData.status !== undefined ? { status: Boolean(formData.status) } : {}),
    }),
};
