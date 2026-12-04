import { createCompanyPositionModel } from "../models/companyPositionModel";

export const companyPositionAdapter = {
    toFrontend: (raw) => {
        if (!raw) return null;

        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;

        return createCompanyPositionModel({
            id: entity.id,
            name: entity.name ?? "",
            description: entity.description ?? "",
            status: Boolean(entity.status ?? true),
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
        status: formData.status !== undefined ? (formData.status ? 1 : 0) : 1,
    }),
};
