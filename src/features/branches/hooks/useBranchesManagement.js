import { useMemo } from "react";
import { useCompanyDetailQuery } from "@/features/companies/queries/useCompanyDetailQuery";
import { useCompanyBranchesQuery } from "../queries/useCompanyBranchesQuery";
import { useStoresQuery } from "../queries/useStoresQuery";
import { useCreateBranchMutation } from "../mutations/useCreateBranchMutation";
import { useUpdateBranchMutation } from "../mutations/useUpdateBranchMutation";
import { useDeleteBranchMutation } from "../mutations/useDeleteBranchMutation";
import { useAssignBranchStaffMutation } from "../mutations/useAssignBranchStaffMutation";
import { useRemoveBranchStaffMutation } from "../mutations/useRemoveBranchStaffMutation";
import { BRANCH_PERMISSIONS } from "../constants/branchConstants";

export const useBranchesManagement = (companyId) => {
    const { data: company, isLoading: isLoadingCompany } = useCompanyDetailQuery(companyId);
    const { data: branches = [], isLoading: isLoadingBranches, isError } = useCompanyBranchesQuery(companyId);
    const { data: stores = [], isLoading: isLoadingStores } = useStoresQuery(companyId);

    const { mutateAsync: createBranchMutate, isPending: isCreating } = useCreateBranchMutation();
    const { mutateAsync: updateBranchMutate, isPending: isUpdating } = useUpdateBranchMutation();
    const { mutateAsync: deleteBranchMutate, isPending: isDeleting } = useDeleteBranchMutation();
    const { mutateAsync: assignStaffMutate, isPending: isAssigningStaff } = useAssignBranchStaffMutation();
    const { mutateAsync: removeStaffMutate, isPending: isRemovingStaff } = useRemoveBranchStaffMutation();

    const permissions = useMemo(() => {
        const list = company?.myPermissions ?? [];
        const has = (perm) => list.includes(perm);

        return {
            canCreate: has(BRANCH_PERMISSIONS.CREATE),
            canUpdate: has(BRANCH_PERMISSIONS.UPDATE),
            canDelete: has(BRANCH_PERMISSIONS.DELETE),
            canManageStaff: has(BRANCH_PERMISSIONS.STAFF_MANAGE),
        };
    }, [company]);

    // Solo miembros activos (invitación aceptada) de la empresa pueden asignarse a sucursales
    const activeCompanyMembers = useMemo(() => {
        return (company?.members ?? []).filter((m) => m.isActive);
    }, [company]);

    const mainBranch = useMemo(() => {
        return branches.find((b) => b.isMain) ?? null;
    }, [branches]);

    const createBranch = (data) => createBranchMutate({ companyId, data });
    const updateBranch = (branchId, data) => updateBranchMutate({ companyId, branchId, data });
    const deleteBranch = (branchId) => deleteBranchMutate({ companyId, branchId });
    const assignStaff = (branchId, data) => assignStaffMutate({ companyId, branchId, data });
    const removeStaff = (branchId, userId) => removeStaffMutate({ companyId, branchId, userId });

    return {
        company,
        branches,
        mainBranch,
        stores,
        activeCompanyMembers,
        permissions,
        isLoading: isLoadingCompany || isLoadingBranches || isLoadingStores,
        isError,
        isSaving: isCreating || isUpdating,
        isDeleting,
        isManagingStaff: isAssigningStaff || isRemovingStaff,
        createBranch,
        updateBranch,
        deleteBranch,
        assignStaff,
        removeStaff,
    };
};
