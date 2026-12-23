import { useMutation, useQueryClient } from "@tanstack/react-query";
import { clientService } from "../services/clientService";
import { clientsKeys } from "../queries/clientsKeys";

export const useDeleteClientMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id) => clientService.deleteClient(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: clientsKeys.all });
        },
    });
};
