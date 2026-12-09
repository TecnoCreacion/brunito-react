export const branchesKeys = {
    all: ["branches"],
    byCompany: (companyId) => [...branchesKeys.all, "company", String(companyId)],
    detail: (companyId, branchId) => [...branchesKeys.byCompany(companyId), "detail", String(branchId)],
    storesByCompany: (companyId) => [...branchesKeys.all, "stores", String(companyId)],
};
