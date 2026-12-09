import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notebooksService } from "../services/notebooksService";
import { notebooksKeys } from "../queries/notebooksKeys";

export const useCreateNotebookMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload) => notebooksService.createNotebook(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: notebooksKeys.lists() });
        },
    });
};
