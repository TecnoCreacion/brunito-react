import { createCategoryModel } from "../models/categoryModel";

export const categoryAdapter = {
    toFrontend: (raw) => {
        if (!raw) return null;

        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;

        return createCategoryModel({
            id: entity.id ?? null,
            userId: entity.user_id ?? null,
            companyId: entity.company_id ?? null,
            name: entity.name ?? "",
            type: entity.type ?? "expense",
            color: entity.color ?? null,
            icon: entity.icon ?? null,
            description: entity.description ?? "",
            isActive: entity.is_active ?? true,
            createdAt: entity.created_at ?? null,
        });
    },

    toFrontendList: (rawList) => {
        const items = Array.isArray(rawList) ? rawList : (rawList?.data ?? []);
        return items.map((item) => categoryAdapter.toFrontend(item)).filter(Boolean);
    },

    toBackend: (formData = {}) => ({
        company_id: formData.companyId ? Number(formData.companyId) : null,
        name: String(formData.name ?? "").trim(),
        type: formData.type || "expense",
        color: formData.color ? String(formData.color).trim() : null,
        icon: formData.icon ? String(formData.icon).trim() : null,
        description: formData.description ? String(formData.description).trim() : null,
        is_active: Boolean(formData.isActive ?? true),
    }),
};
