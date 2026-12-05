import { useMemo } from "react";
import { useCompanyDetailQuery } from "../queries/useCompanyDetailQuery";
import { usePermissionsCatalogQuery } from "../queries/usePermissionsCatalogQuery";
import { useCreatePositionMutation } from "../mutations/useCreatePositionMutation";
import { useUpdatePositionMutation } from "../mutations/useUpdatePositionMutation";
import { useDeletePositionMutation } from "../mutations/useDeletePositionMutation";
import { useAddMemberMutation } from "../mutations/useAddMemberMutation";
import { useUpdateMemberMutation } from "../mutations/useUpdateMemberMutation";
import { useRemoveMemberMutation } from "../mutations/useRemoveMemberMutation";
import { COMPANY_PERMISSIONS } from "../constants/companyConstants";

export const useCompanyManagement = (companyId) => {
    const { data: company = null, isLoading: isLoadingCompany, isError: isErrorCompany } = useCompanyDetailQuery(companyId);

    const { data: permissionsCatalog = [], isLoading: isLoadingCatalog } = usePermissionsCatalogQuery();

    const { mutateAsync: createPosition, isPending: isCreatingPosition } = useCreatePositionMutation();
    const { mutateAsync: updatePosition, isPending: isUpdatingPosition } = useUpdatePositionMutation();
    const { mutateAsync: deletePosition, isPending: isDeletingPosition } = useDeletePositionMutation();

    const { mutateAsync: addMember, isPending: isAddingMember } = useAddMemberMutation();
    const { mutateAsync: updateMember, isPending: isUpdatingMember } = useUpdateMemberMutation();
    const { mutateAsync: removeMember, isPending: isRemovingMember } = useRemoveMemberMutation();

    // Capacidades efectivas entregadas por Laravel (my_permissions) para controlar la UI
    const capabilities = useMemo(() => {
        const granted = new Set(company?.myPermissions ?? []);
        return {
            canUpdateCompany: granted.has(COMPANY_PERMISSIONS.UPDATE),
            canDeleteCompany: granted.has(COMPANY_PERMISSIONS.DELETE),
            canManageMembers: granted.has(COMPANY_PERMISSIONS.MEMBERS_MANAGE),
            canManagePositions: granted.has(COMPANY_PERMISSIONS.POSITIONS_MANAGE),
        };
    }, [company?.myPermissions]);

    return {
        company,
        positions: company?.positions ?? [],
        members: company?.members ?? [],
        permissionsCatalog,
        capabilities,
        isLoading: isLoadingCompany || isLoadingCatalog,
        isError: isErrorCompany,

        // Acciones de Cargos
        createPosition: (data) => createPosition({ companyId, data }),
        updatePosition: (positionId, data) => updatePosition({ companyId, positionId, data }),
        deletePosition: (positionId) => deletePosition({ companyId, positionId }),
        isSavingPosition: isCreatingPosition || isUpdatingPosition,
        isDeletingPosition,

        // Acciones de Miembros
        addMember: (data) => addMember({ companyId, data }),
        updateMember: (userId, data) => updateMember({ companyId, userId, data }),
        removeMember: (userId) => removeMember({ companyId, userId }),
        isSavingMember: isAddingMember || isUpdatingMember,
        isRemovingMember,
    };
};
