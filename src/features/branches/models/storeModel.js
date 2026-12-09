export const createStoreModel = (data = {}) => ({
    id: data.id ?? null,
    userId: data.userId ?? null,
    companyId: data.companyId ?? null,
    isInternal: Boolean(data.isInternal ?? false),
    country: data.country ?? "Chile",
    identifier: data.identifier ?? "",
    name: data.name ?? "",
    legalCompany: data.legalCompany ?? "",
    description: data.description ?? "",
    status: Boolean(data.status ?? true),
    branchesCount: Number(data.branchesCount ?? 0),
});
