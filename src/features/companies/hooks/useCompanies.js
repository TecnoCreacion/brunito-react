import { useCompaniesQuery } from "../queries/useCompaniesQuery";
import { useCreateCompanyMutation } from "../mutations/useCreateCompanyMutation";
import { useUpdateCompanyMutation } from "../mutations/useUpdateCompanyMutation";
import { useDeleteCompanyMutation } from "../mutations/useDeleteCompanyMutation";

export const useCompanies = () => {
    const { data: companies = [], isLoading, isError, refetch } = useCompaniesQuery();

    const { mutateAsync: createCompany, isPending: isCreating } = useCreateCompanyMutation();
    const { mutateAsync: updateCompany, isPending: isUpdating } = useUpdateCompanyMutation();
    const { mutateAsync: deleteCompany, isPending: isDeleting } = useDeleteCompanyMutation();

    return {
        companies,
        isLoading,
        isError,
        refetch,
        createCompany,
        updateCompany,
        deleteCompany,
        isCreating,
        isUpdating,
        isDeleting,
    };
};
