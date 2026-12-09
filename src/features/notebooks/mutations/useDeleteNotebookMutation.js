import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notebooksService } from "../services/notebooksService";
import { notebooksKeys } from "../queries/notebooksKeys";

export const useDeleteNotebookMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id) => notebooksService.deleteNotebook(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: notebooksKeys.all });
        },
    });
};
