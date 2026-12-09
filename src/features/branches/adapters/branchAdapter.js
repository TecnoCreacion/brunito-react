import { createBranchModel } from "../models/branchModel";

const adaptBranchStaffItem = (rawUser) => ({
    id: rawUser.id,
    name: rawUser.name ?? "",
    email: rawUser.email ?? "",
    isPrimary: Boolean(rawUser.pivot?.is_primary ?? false),
    isActive: Boolean(rawUser.pivot?.is_active ?? true),
    assignedAt: rawUser.pivot?.created_at ?? null,
});

export const branchAdapter = {
    toFrontend: (raw) => {
        if (!raw) return null;

        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;

        const staff = Array.isArray(entity.staff) ? entity.staff.map(adaptBranchStaffItem) : [];

        return createBranchModel({
            id: entity.id ?? null,
            userId: entity.user_id ?? null,
            storeId: entity.store_id ?? null,
            companyId: entity.company_id ?? null,
            code: entity.code ?? "",
            name: entity.name ?? "",
            city: entity.city ?? "",
            address: entity.address ?? "",
            phone: entity.phone ?? "",
            isMain: Boolean(entity.is_main ?? false),
            description: entity.description ?? "",
            latitude: entity.latitude ?? "",
            longitude: entity.longitude ?? "",
            maps: entity.maps ?? "",
            status: Boolean(entity.status ?? true),
            staffCount: Number(entity.staff_count ?? staff.length),
            expensesCount: Number(entity.expenses_count ?? 0),
            store: entity.store
                ? {
                      id: entity.store.id,
                      name: entity.store.name,
                      isInternal: Boolean(entity.store.is_internal ?? false),
                  }
                : null,
            staff,
            createdAt: entity.created_at ?? null,
            updatedAt: entity.updated_at ?? null,
        });
    },

    toFrontendList: (rawList) => {
        const items = Array.isArray(rawList) ? rawList : (rawList?.data ?? []);
        return items.map((item) => branchAdapter.toFrontend(item)).filter(Boolean);
    },

    toBackend: (formData) => ({
        store_id: formData.storeId ? Number(formData.storeId) : null,
        code: formData.code ? String(formData.code).trim().toUpperCase() : null,
        name: String(formData.name ?? "").trim(),
        city: formData.city ? String(formData.city).trim() : null,
        address: formData.address ? String(formData.address).trim() : null,
        phone: formData.phone ? String(formData.phone).trim() : null,
        description: formData.description ? String(formData.description).trim() : null,
        maps: formData.maps ? String(formData.maps).trim() : null,
        status: formData.status !== undefined ? (formData.status ? 1 : 0) : 1,
    }),
};
