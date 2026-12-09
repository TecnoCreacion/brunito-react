import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notebooksService } from "../services/notebooksService";
import { notebooksKeys } from "../queries/notebooksKeys";

export const useUpdateNoteMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ notebookId, noteId, payload }) => notebooksService.updateNote(notebookId, noteId, payload),
        onSuccess: (_, { notebookId }) => {
            queryClient.invalidateQueries({ queryKey: notebooksKeys.lists() });
            queryClient.invalidateQueries({ queryKey: notebooksKeys.detail(notebookId) });
        },
    });
};
