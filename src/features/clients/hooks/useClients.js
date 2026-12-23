import { useClientsQuery } from "../queries/useClientsQuery";
import { useCreateClientMutation } from "../mutations/useCreateClientMutation";
import { useUpdateClientMutation } from "../mutations/useUpdateClientMutation";
import { useDeleteClientMutation } from "../mutations/useDeleteClientMutation";

export const useClients = (companyId, filters = {}) => {
    const queryFilters = { companyId, ...filters };

    const clientsQuery = useClientsQuery(queryFilters);
    const createMutation = useCreateClientMutation();
    const updateMutation = useUpdateClientMutation();
    const deleteMutation = useDeleteClientMutation();

    return {
        clients: clientsQuery.data ?? [],
        isLoading: clientsQuery.isLoading,
        isError: clientsQuery.isError,
        error: clientsQuery.error,
        refetch: clientsQuery.refetch,
        createClient: (formData) => createMutation.mutateAsync({ formData, companyId }),
        updateClient: (id, formData) => updateMutation.mutateAsync({ id, formData, companyId }),
        deleteClient: (id) => deleteMutation.mutateAsync(id),
        isSaving: createMutation.isPending || updateMutation.isPending,
        isDeleting: deleteMutation.isPending,
    };
};
