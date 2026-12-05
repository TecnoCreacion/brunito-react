export const createCompanyPositionModel = (data = {}) => ({
    id: data.id ?? null,
    companyId: data.companyId ?? null,
    name: data.name ?? "",
    description: data.description ?? "",
    isSystem: Boolean(data.isSystem ?? false),
    status: Boolean(data.status ?? true),
    permissions: Array.isArray(data.permissions) ? data.permissions : [],
    createdAt: data.createdAt ?? null,
    updatedAt: data.updatedAt ?? null,
});

export const INITIAL_POSITION_FORM = {
    name: "",
    description: "",
    status: true,
    permissions: [],
};
