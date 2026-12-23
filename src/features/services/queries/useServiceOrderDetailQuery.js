import { useQuery } from "@tanstack/react-query";
import { servicesKeys } from "./servicesKeys";
import { serviceOrderService } from "../services/serviceOrderService";

export const useServiceOrderDetailQuery = (id, options = {}) => {
    return useQuery({
        queryKey: servicesKeys.detail(id),
        queryFn: () => serviceOrderService.getServiceOrderById(id),
        enabled: Boolean(id),
        ...options,
    });
};
