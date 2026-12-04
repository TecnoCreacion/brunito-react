export const createCompanyMemberModel = (data = {}) => ({
    id: data.id ?? null,
    familyId: data.familyId ?? null,
    userId: data.userId ?? null,
    registeredAt: data.registeredAt ?? null,
    updatedAt: data.updatedAt ?? null,
    approved: Boolean(data.approved ?? false),
    approvedDate: data.approvedDate ?? null,
    status: Boolean(data.status ?? true),
    // Relaciones opcionales si Laravel las incluye con with(['user', 'family'])
    user: data.user ?? null,
    family: data.family ?? null,
});

export const INITIAL_MEMBER_FORM = {
    familyId: "",
    userId: "",
    approved: false,
    status: true,
};
