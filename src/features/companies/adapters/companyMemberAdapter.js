import { createCompanyMemberModel } from "../models/companyMemberModel";

export const companyMemberAdapter = {
    toFrontend: (raw) => {
        if (!raw) return null;

        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;
        const pivot = entity.pivot || {};

        return createCompanyMemberModel({
            id: entity.id ?? null,
            name: entity.name ?? "",
            email: entity.email ?? "",
            companyPositionId: pivot.company_position_id !== undefined && pivot.company_position_id !== null ? Number(pivot.company_position_id) : null,
            role: pivot.role ?? "member",
            isActive: pivot.is_active !== undefined ? Boolean(pivot.is_active) : false,
            invitationStatus: pivot.invitation_status ?? "accepted",
            invitedBy: pivot.invited_by !== undefined && pivot.invited_by !== null ? Number(pivot.invited_by) : null,
            respondedAt: pivot.responded_at ?? null,
            joinedAt: pivot.created_at ?? null,
        });
    },

    toFrontendList: (rawList) => {
        const items = Array.isArray(rawList) ? rawList : (rawList?.data ?? []);
        return items.map((item) => companyMemberAdapter.toFrontend(item)).filter(Boolean);
    },

    toBackend: (formData) => ({
        ...(formData.email ? { email: String(formData.email).trim().toLowerCase() } : {}),
        company_position_id: formData.companyPositionId ? Number(formData.companyPositionId) : null,
        ...(formData.isActive !== undefined ? { is_active: Boolean(formData.isActive) } : {}),
    }),
};
