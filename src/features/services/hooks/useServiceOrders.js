import { useServiceOrdersQuery } from "../queries/useServiceOrdersQuery";
import { useCreateServiceOrderMutation } from "../mutations/useCreateServiceOrderMutation";
import { useUpdateServiceOrderMutation } from "../mutations/useUpdateServiceOrderMutation";
import { useDeleteServiceOrderMutation } from "../mutations/useDeleteServiceOrderMutation";

export const useServiceOrders = (companyId, filters = {}) => {
    const queryFilters = { companyId, ...filters };

    const ordersQuery = useServiceOrdersQuery(queryFilters);
    const createMutation = useCreateServiceOrderMutation();
    const updateMutation = useUpdateServiceOrderMutation();
    const deleteMutation = useDeleteServiceOrderMutation();

    return {
        serviceOrders: ordersQuery.data ?? [],
        isLoading: ordersQuery.isLoading,
        isError: ordersQuery.isError,
        error: ordersQuery.error,
        refetch: ordersQuery.refetch,
        createServiceOrder: (formData) => createMutation.mutateAsync({ formData, companyId }),
        updateServiceOrder: (id, formData) => updateMutation.mutateAsync({ id, formData, companyId }),
        deleteServiceOrder: (id) => deleteMutation.mutateAsync(id),
        isSaving: createMutation.isPending || updateMutation.isPending,
        isDeleting: deleteMutation.isPending,
    };
};
