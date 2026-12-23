import { useQuery } from "@tanstack/react-query";
import { clientsKeys } from "./clientsKeys";
import { clientService } from "../services/clientService";

export const useClientsQuery = (filters = {}, options = {}) => {
    return useQuery({
        queryKey: clientsKeys.list(filters),
        queryFn: () => clientService.getClients(filters),
        enabled: Boolean(filters.companyId),
        ...options,
    });
};
