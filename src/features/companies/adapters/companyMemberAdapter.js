import { createCompanyMemberModel } from "../models/companyMemberModel";

export const companyMemberAdapter = {
    toFrontend: (raw) => {
        if (!raw) return null;

        // Desenvuelve si viene dentro de ApiResponse::success({ data })
        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;

        return createCompanyMemberModel({
            id: entity.id,
            familyId: entity.family_id ?? null,
            userId: entity.user_id ?? null,
            registeredAt: entity.registered ?? entity.created_at ?? null,
            updatedAt: entity.updated ?? entity.updated_at ?? null,
            approved: Boolean(entity.approved ?? false),
            approvedDate: entity.approved_date ?? null,
            status: Boolean(entity.status ?? true),
            user: entity.user
                ? {
                      id: entity.user.id,
                      name: entity.user.name,
                      email: entity.user.email,
                  }
                : null,
            family: entity.family
                ? {
                      id: entity.family.id,
                      name: entity.family.name,
                  }
                : null,
        });
    },

    toFrontendList: (rawList) => {
        const items = Array.isArray(rawList) ? rawList : (rawList?.data ?? []);
        return items.map((item) => companyMemberAdapter.toFrontend(item)).filter(Boolean);
    },

    toBackend: (formData) => ({
        family_id: formData.familyId ? Number(formData.familyId) : null,
        user_id: formData.userId ? Number(formData.userId) : null,
        approved: formData.approved ? 1 : 0,
        status: formData.status !== undefined ? (formData.status ? 1 : 0) : 1,
    }),
};
