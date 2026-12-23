import { useQuery } from "@tanstack/react-query";
import { servicesKeys } from "./servicesKeys";
import { serviceOrderService } from "../services/serviceOrderService";

export const useServiceOrdersQuery = (filters = {}, options = {}) => {
    return useQuery({
        queryKey: servicesKeys.list(filters),
        queryFn: () => serviceOrderService.getServiceOrders(filters),
        enabled: Boolean(filters.companyId),
        ...options,
    });
};
