export const companiesKeys = {
    all: ["companies"],
    lists: () => [...companiesKeys.all, "list"],
    details: () => [...companiesKeys.all, "detail"],
    detail: (companyId) => [...companiesKeys.details(), String(companyId)],
    permissionsCatalog: () => [...companiesKeys.all, "permissions-catalog"],
    positions: (companyId) => [...companiesKeys.detail(companyId), "positions"],
    members: (companyId) => [...companiesKeys.detail(companyId), "members"],
};
