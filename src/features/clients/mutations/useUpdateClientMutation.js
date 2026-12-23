import { useMutation, useQueryClient } from "@tanstack/react-query";
import { clientService } from "../services/clientService";
import { clientsKeys } from "../queries/clientsKeys";

export const useUpdateClientMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, formData, companyId }) => clientService.updateClient(id, formData, companyId),
        onSuccess: (_, { id }) => {
            queryClient.invalidateQueries({ queryKey: clientsKeys.lists() });
            queryClient.invalidateQueries({ queryKey: clientsKeys.detail(id) });
        },
    });
};
