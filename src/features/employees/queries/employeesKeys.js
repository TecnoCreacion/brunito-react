export const employeesKeys = {
    all: ["employees"],
    lists: () => [...employeesKeys.all, "list"],
    byCompany: (companyId, filters = {}) => [...employeesKeys.lists(), Number(companyId), filters],
    details: () => [...employeesKeys.all, "detail"],
    detail: (companyId, employeeId) => [...employeesKeys.details(), Number(companyId), Number(employeeId)],
};
