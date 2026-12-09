import { createBranchModel } from "../models/branchModel";

export const branchAdapter = {
    toFrontend: (raw) => {
        if (!raw) return null;

        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;

        return createBranchModel({
            id: entity.id ?? null,
            userId: entity.user_id ?? null,
            companyId: entity.company_id ?? null,
            storeId: entity.store_id ?? null,
            code: entity.code ?? "",
            name: entity.name ?? "",
            city: entity.city ?? "",
            address: entity.address ?? "",
            description: entity.description ?? "",
            latitude: entity.latitude ?? "",
            longitude: entity.longitude ?? "",
            maps: entity.maps ?? "",
            isMain: Boolean(entity.is_main ?? false),
            status: Boolean(entity.status ?? true),
            createdAt: entity.created_at ?? null,
            updatedAt: entity.updated_at ?? null,
            deletedAt: entity.deleted_at ?? null,
        });
    },

    toFrontendList: (rawList) => {
        const items = Array.isArray(rawList) ? rawList : (rawList?.data ?? []);
        return items.map((item) => branchAdapter.toFrontend(item)).filter(Boolean);
    },

    toBackend: (formData) => ({
        ...(formData.companyId ? { company_id: Number(formData.companyId) } : {}),
        ...(formData.storeId ? { store_id: Number(formData.storeId) } : {}),
        code: formData.code ? String(formData.code).trim() : null,
        name: String(formData.name ?? "").trim(),
        city: formData.city ? String(formData.city).trim() : null,
        address: formData.address ? String(formData.address).trim() : null,
        description: formData.description ? String(formData.description).trim() : null,
        latitude: formData.latitude ? String(formData.latitude).trim() : null,
        longitude: formData.longitude ? String(formData.longitude).trim() : null,
        maps: formData.maps ? String(formData.maps).trim() : null,
        is_main: formData.isMain !== undefined ? (formData.isMain ? 1 : 0) : 0,
        status: formData.status !== undefined ? (formData.status ? 1 : 0) : 1,
    }),
};
