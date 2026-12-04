export const createCompanyModel = (data = {}) => ({
    id: data.id ?? null,
    ownerId: data.ownerId ?? null,
    country: data.country ?? "Chile",
    identifier: data.identifier ?? "",
    name: data.name ?? "",
    legalName: data.legalName ?? "",
    currency: data.currency ?? "CLP",
    description: data.description ?? "",
    status: Boolean(data.status ?? true),
    createdAt: data.createdAt ?? null,
    updatedAt: data.updatedAt ?? null,
    deletedAt: data.deletedAt ?? null,
    // Relación opcional si el endpoint incluye with(['owner']) o datos pivote de company_user
    owner: data.owner ?? null,
    role: data.role ?? null,
});

export const INITIAL_COMPANY_FORM = {
    country: "Chile",
    identifier: "",
    name: "",
    legalName: "",
    currency: "CLP",
    description: "",
    status: true,
};
