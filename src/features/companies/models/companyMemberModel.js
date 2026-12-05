export const createCompanyMemberModel = (data = {}) => {
    const invitationStatus = data.invitationStatus ?? "accepted";

    return {
        id: data.id ?? null,
        name: data.name ?? "",
        email: data.email ?? "",
        companyPositionId: data.companyPositionId ?? null,
        role: data.role ?? "member",
        isActive: Boolean(data.isActive ?? false),
        invitationStatus, // 'pending' | 'accepted' | 'rejected'
        isPending: invitationStatus === "pending",
        isRejected: invitationStatus === "rejected",
        invitedBy: data.invitedBy ?? null,
        respondedAt: data.respondedAt ?? null,
        joinedAt: data.joinedAt ?? null,
    };
};

export const INITIAL_COMPANY_MEMBER_FORM = {
    email: "",
    companyPositionId: null,
    isActive: true,
};
