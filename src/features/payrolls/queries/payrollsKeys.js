export const payrollsKeys = {
    all: ["payrolls"],
    lists: () => [...payrollsKeys.all, "list"],
    byCompany: (companyId) => [...payrollsKeys.lists(), Number(companyId)],
    details: () => [...payrollsKeys.all, "detail"],
    detail: (companyId, periodId) => [...payrollsKeys.details(), Number(companyId), Number(periodId)],
};
