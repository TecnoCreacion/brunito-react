export const createFamilyMemberModel = (data = {}) => ({
    id: data.id ?? null,
    familyId: data.familyId ?? null,
    userId: data.userId ?? null,
    name: data.name ?? "",
    country: data.country ?? "Chile",
    identifier: data.identifier ?? "",
    email: data.email ?? "",
    phone: data.phone ?? "",
    birthDate: data.birthDate ?? "",
    relationship: data.relationship ?? "other",
    approved: Boolean(data.approved ?? false),
    invitationStatus: data.invitationStatus ?? "unlinked",
    approvedDate: data.approvedDate ?? null,
    respondedAt: data.respondedAt ?? null,
    status: Boolean(data.status ?? true),
    notes: data.notes ?? "",
    user: data.user ?? null,
});

export const createFamilyModel = (data = {}) => ({
    id: data.id ?? null,
    ownerId: data.ownerId ?? data.userId ?? null,
    userId: data.userId ?? data.ownerId ?? null,
    name: data.name ?? "",
    description: data.description ?? "",
    status: Boolean(data.status ?? true),
    owner: data.owner ?? null,
    members: Array.isArray(data.members) ? data.members : [],
    unions: Array.isArray(data.unions) ? data.unions : [],
    filiations: Array.isArray(data.filiations) ? data.filiations : [],
    acceptedCount: Number(data.acceptedCount ?? 0),
    pendingCount: Number(data.pendingCount ?? 0),
    createdAt: data.createdAt ?? null,
});

export const INITIAL_FAMILY_FORM = {
    name: "",
    description: "",
    status: true,
};

export const INITIAL_FAMILY_MEMBER_FORM = {
    name: "",
    country: "Chile",
    identifier: "",
    email: "",
    phone: "",
    birthDate: "",
    relationship: "spouse",
    notes: "",
    status: true,
};
