export const createCompanyPositionModel = (data = {}) => ({
    id: data.id ?? null,
    name: data.name ?? "",
    description: data.description ?? "",
    status: Boolean(data.status ?? true),
    createdAt: data.createdAt ?? null,
    updatedAt: data.updatedAt ?? null,
});

export const INITIAL_POSITION_FORM = {
    name: "",
    description: "",
    status: true,
};
