import { createStoreModel } from "../models/storeModel";

export const storeAdapter = {
    toFrontend: (raw) => {
        if (!raw) return null;

        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;

        return createStoreModel({
            id: entity.id ?? null,
            userId: entity.user_id ?? null,
            companyId: entity.company_id ?? null,
            isInternal: Boolean(entity.is_internal ?? false),
            country: entity.country ?? "Chile",
            identifier: entity.identifier ?? "",
            name: entity.name ?? "",
            legalCompany: entity.legal_company ?? "",
            description: entity.description ?? "",
            status: Boolean(entity.status ?? true),
            branchesCount: Number(entity.branches_count ?? 0),
        });
    },

    toFrontendList: (rawList) => {
        const items = Array.isArray(rawList) ? rawList : (rawList?.data ?? []);
        return items.map((item) => storeAdapter.toFrontend(item)).filter(Boolean);
    },
};
