import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notebooksService } from "../services/notebooksService";
import { notebooksKeys } from "../queries/notebooksKeys";

export const useUpdateNotebookMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ notebookId, noteId, payload, unlockToken = null }) => notebooksService.updateNote(notebookId, noteId, payload, unlockToken),
        onSuccess: (_, { id }) => {
            queryClient.invalidateQueries({ queryKey: notebooksKeys.lists() });
            queryClient.invalidateQueries({ queryKey: notebooksKeys.detail(id) });
        },
    });
};
