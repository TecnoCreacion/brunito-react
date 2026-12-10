import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notebooksService } from "../services/notebooksService";
import { notebooksKeys } from "../queries/notebooksKeys";

export const useUpdateNotebookMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ notebookId, payload, unlockToken = null }) => notebooksService.updateNotebook(notebookId, payload, unlockToken),
        onSuccess: (_, { id }) => {
            queryClient.invalidateQueries({ queryKey: notebooksKeys.lists() });
            queryClient.invalidateQueries({ queryKey: notebooksKeys.detail(id) });
        },
    });
};
