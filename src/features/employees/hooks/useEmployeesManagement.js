import { useMemo } from "react";
import { useCompanyDetailQuery } from "@/features/companies/queries/useCompanyDetailQuery";
import { useEmployeesQuery } from "../queries/useEmployeesQuery";
import { useCreateEmployeeMutation } from "../mutations/useCreateEmployeeMutation";
import { useUpdateEmployeeMutation } from "../mutations/useUpdateEmployeeMutation";
import { useDeleteEmployeeMutation } from "../mutations/useDeleteEmployeeMutation";
import { EMPLOYEE_PERMISSIONS } from "../constants/employeeConstants";

export const useEmployeesManagement = (companyId, filters = {}) => {
    const { data: company, isLoading: isLoadingCompany } = useCompanyDetailQuery(companyId);
    const { data: employees = [], isLoading: isLoadingEmployees, isError } = useEmployeesQuery(companyId, filters);

    const { mutateAsync: createMutate, isPending: isCreating } = useCreateEmployeeMutation();
    const { mutateAsync: updateMutate, isPending: isUpdating } = useUpdateEmployeeMutation();
    const { mutateAsync: deleteMutate, isPending: isDeleting } = useDeleteEmployeeMutation();

    const permissions = useMemo(() => {
        const list = company?.myPermissions ?? [];
        return {
            canView: list.includes(EMPLOYEE_PERMISSIONS.VIEW) || list.includes(EMPLOYEE_PERMISSIONS.MANAGE),
            canManage: list.includes(EMPLOYEE_PERMISSIONS.MANAGE),
        };
    }, [company]);

    const activeCompanyUsers = useMemo(() => (company?.members ?? []).filter((m) => m.isActive), [company]);

    const createEmployee = (data) => createMutate({ companyId, data });
    const updateEmployee = (employeeId, data) => updateMutate({ companyId, employeeId, data });
    const deleteEmployee = (employeeId) => deleteMutate({ companyId, employeeId });

    return {
        company,
        employees,
        branches: company?.branches ?? [],
        positions: company?.positions ?? [],
        activeCompanyUsers,
        permissions,
        isLoading: isLoadingCompany || isLoadingEmployees,
        isError,
        isSaving: isCreating || isUpdating,
        isDeleting,
        createEmployee,
        updateEmployee,
        deleteEmployee,
    };
};
