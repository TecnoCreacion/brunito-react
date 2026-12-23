import { useMutation, useQueryClient } from "@tanstack/react-query";
import { serviceOrderService } from "../services/serviceOrderService";
import { servicesKeys } from "../queries/servicesKeys";

export const useUpdateServiceOrderMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, formData, companyId }) => serviceOrderService.updateServiceOrder(id, formData, companyId),
        onSuccess: (_, { id }) => {
            queryClient.invalidateQueries({ queryKey: servicesKeys.lists() });
            queryClient.invalidateQueries({ queryKey: servicesKeys.detail(id) });
            queryClient.invalidateQueries({ queryKey: ["products"] });
        },
    });
};
