import { useMutation, useQueryClient } from "@tanstack/react-query";
import { serviceOrderService } from "../services/serviceOrderService";
import { servicesKeys } from "../queries/servicesKeys";

export const useDeleteServiceOrderMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id) => serviceOrderService.deleteServiceOrder(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: servicesKeys.all });
            queryClient.invalidateQueries({ queryKey: ["products"] });
        },
    });
};
