import { useMutation, useQueryClient } from "@tanstack/react-query";
import { clientService } from "../services/clientService";
import { clientsKeys } from "../queries/clientsKeys";

export const useCreateClientMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ formData, companyId }) => clientService.createClient(formData, companyId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: clientsKeys.lists() });
        },
    });
};
