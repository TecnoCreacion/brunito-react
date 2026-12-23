import { useMutation, useQueryClient } from "@tanstack/react-query";
import { serviceOrderService } from "../services/serviceOrderService";
import { servicesKeys } from "../queries/servicesKeys";

export const useCreateServiceOrderMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ formData, companyId }) => serviceOrderService.createServiceOrder(formData, companyId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: servicesKeys.lists() });
            queryClient.invalidateQueries({ queryKey: ["products"] });
        },
    });
};
