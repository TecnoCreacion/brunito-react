import { createCompanyModel } from "../models/companyModel";
import { companyPositionAdapter } from "./companyPositionAdapter";
import { companyMemberAdapter } from "./companyMemberAdapter";

export const companyAdapter = {
    toFrontend: (raw) => {
        if (!raw) return null;

        // Desenvuelve si viene dentro de ApiResponse::success({ data })
        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;

        const positions = Array.isArray(entity.positions) ? companyPositionAdapter.toFrontendList(entity.positions) : [];

        const members = Array.isArray(entity.users) ? companyMemberAdapter.toFrontendList(entity.users) : [];

        return createCompanyModel({
            id: entity.id ?? null,
            ownerId: entity.owner_id ?? null,
            country: entity.country ?? "Chile",
            identifier: entity.identifier ?? "",
            name: entity.name ?? "",
            legalName: entity.legal_name ?? "",
            currency: entity.currency ?? "CLP",
            description: entity.description ?? "",
            status: Boolean(entity.status ?? true),
            usersCount: Number(entity.users_count ?? members.length),
            positionsCount: Number(entity.positions_count ?? positions.length),
            myPermissions: Array.isArray(entity.my_permissions) ? entity.my_permissions.filter(Boolean) : [],
            owner: entity.owner
                ? {
                      id: entity.owner.id,
                      name: entity.owner.name,
                      email: entity.owner.email,
                  }
                : null,
            role: entity.pivot?.role ?? entity.role ?? null,
            positions,
            members,
            createdAt: entity.created_at ?? null,
            updatedAt: entity.updated_at ?? null,
            deletedAt: entity.deleted_at ?? null,
        });
    },

    toFrontendList: (rawList) => {
        const items = Array.isArray(rawList) ? rawList : (rawList?.data ?? []);
        return items.map((item) => companyAdapter.toFrontend(item)).filter(Boolean);
    },

    toBackend: (formData) => ({
        country: String(formData.country ?? "Chile").trim(),
        identifier: formData.identifier ? String(formData.identifier).trim() : null,
        name: String(formData.name ?? "").trim(),
        legal_name: formData.legalName ? String(formData.legalName).trim() : null,
        currency: String(formData.currency ?? "CLP")
            .trim()
            .toUpperCase(),
        description: formData.description ? String(formData.description).trim() : null,
        status: formData.status !== undefined ? (formData.status ? 1 : 0) : 1,
    }),
};
