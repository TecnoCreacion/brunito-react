import { createFamilyMemberModel, createFamilyModel } from "../models/familyModel";

export const familyAdapter = {
    memberToFrontend: (raw) => {
        if (!raw) return null;
        const item = raw?.data && !Array.isArray(raw.data) ? raw.data : raw;

        return createFamilyMemberModel({
            id: item.id,
            familyId: item.family_id ?? null,
            userId: item.user_id ?? null,
            name: item.name ?? item.user?.name ?? "",
            country: item.country ?? "Chile",
            identifier: item.identifier ?? item.user?.identifier ?? "",
            email: item.email ?? item.user?.email ?? "",
            phone: item.phone ?? "",
            birthDate: item.birth_date ?? "",
            relationship: item.relationship ?? "other",
            approved: Boolean(item.approved ?? false),
            invitationStatus: item.invitation_status ?? (item.approved ? "accepted" : "unlinked"),
            approvedDate: item.approved_date ?? null,
            respondedAt: item.responded_at ?? null,
            status: Boolean(item.status ?? true),
            notes: item.notes ?? "",
            user: item.user
                ? {
                      id: item.user.id,
                      name: item.user.name,
                      email: item.user.email,
                      identifier: item.user.identifier ?? null,
                  }
                : null,
        });
    },

    toFrontend: (raw) => {
        if (!raw) return null;
        const entity = raw?.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;
        const members = Array.isArray(entity.members) ? entity.members.map(familyAdapter.memberToFrontend).filter(Boolean) : [];

        const unions = Array.isArray(entity.unions)
            ? entity.unions.map((u) => ({
                  id: u.id,
                  familyId: u.family_id ?? u.familyId ?? null,
                  partnerAId: u.partner_a_id ?? u.partnerAId ?? null,
                  partnerBId: u.partner_b_id ?? u.partnerBId ?? null,
                  unionType: u.union_type ?? u.unionType ?? "partnership",
                  startDate: u.start_date ?? u.startDate ?? null,
                  endDate: u.end_date ?? u.endDate ?? null,
              }))
            : [];

        const filiations = Array.isArray(entity.filiations)
            ? entity.filiations.map((f) => ({
                  id: f.id,
                  familyId: f.family_id ?? f.familyId ?? null,
                  unionId: f.union_id ?? f.unionId ?? null,
                  parentMemberId: f.parent_member_id ?? f.parentMemberId ?? null,
                  childMemberId: f.child_member_id ?? f.childMemberId ?? null,
                  filiationType: f.filiation_type ?? f.filiationType ?? "biological",
              }))
            : [];

        return createFamilyModel({
            id: entity.id,
            ownerId: entity.user_id ?? null,
            name: entity.name ?? "",
            description: entity.description ?? "",
            status: Boolean(entity.status ?? true),
            owner: entity.owner
                ? {
                      id: entity.owner.id,
                      name: entity.owner.name,
                      email: entity.owner.email,
                  }
                : null,
            members,
            unions,
            filiations,
            acceptedCount: members.filter((m) => m.invitationStatus === "accepted").length,
            pendingCount: members.filter((m) => m.invitationStatus === "pending").length,
            createdAt: entity.created_at ?? null,
        });
    },

    toFrontendList: (rawList) => {
        const list = Array.isArray(rawList) ? rawList : (rawList?.data ?? []);
        return list.map(familyAdapter.toFrontend).filter(Boolean);
    },

    familyToBackend: (formData) => ({
        name: String(formData.name || "").trim(),
        description: formData.description ? String(formData.description).trim() : null,
        status: formData.status !== undefined ? Boolean(formData.status) : true,
    }),

    memberToBackend: (formData) => ({
        name: String(formData.name || "").trim(),
        country: formData.country || "Chile",
        identifier: formData.identifier ? String(formData.identifier).trim() : null,
        email: formData.email ? String(formData.email).trim() : null,
        phone: formData.phone ? String(formData.phone).trim() : null,
        birth_date: formData.birthDate || null,
        relationship: formData.relationship || "other",
        notes: formData.notes ? String(formData.notes).trim() : null,
        status: formData.status !== undefined ? Boolean(formData.status) : true,
    }),
};
