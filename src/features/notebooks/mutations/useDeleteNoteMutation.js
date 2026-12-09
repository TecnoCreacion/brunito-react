import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notebooksService } from "../services/notebooksService";
import { notebooksKeys } from "../queries/notebooksKeys";

export const useDeleteNoteMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ notebookId, noteId }) => notebooksService.deleteNote(notebookId, noteId),
        onSuccess: (_, { notebookId }) => {
            queryClient.invalidateQueries({ queryKey: notebooksKeys.lists() });
            queryClient.invalidateQueries({ queryKey: notebooksKeys.detail(notebookId) });
        },
    });
};
