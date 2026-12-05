import { createCompanyPositionModel } from "../models/companyPositionModel";

export const companyPositionAdapter = {
    toFrontend: (raw) => {
        if (!raw) return null;

        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;

        return createCompanyPositionModel({
            id: entity.id ?? null,
            companyId: entity.company_id ?? null,
            name: entity.name ?? "",
            description: entity.description ?? "",
            isSystem: Boolean(entity.is_system ?? false),
            status: Boolean(entity.status ?? true),
            permissions: Array.isArray(entity.permissions) ? entity.permissions.map((p) => (typeof p === "string" ? p : p?.permission)).filter(Boolean) : [],
            createdAt: entity.created_at ?? null,
            updatedAt: entity.updated_at ?? null,
        });
    },

    toFrontendList: (rawList) => {
        const items = Array.isArray(rawList) ? rawList : (rawList?.data ?? []);
        return items.map((item) => companyPositionAdapter.toFrontend(item)).filter(Boolean);
    },

    toBackend: (formData) => ({
        name: String(formData.name ?? "").trim(),
        description: formData.description ? String(formData.description).trim() : null,
        status: formData.status !== undefined ? Boolean(formData.status) : true,
        permissions: Array.isArray(formData.permissions) ? Array.from(new Set(formData.permissions.filter(Boolean))) : [],
    }),
};
