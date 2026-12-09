import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notebooksService } from "../services/notebooksService";
import { notebooksKeys } from "../queries/notebooksKeys";

export const useLockNotebookMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, password, passwordConfirmation }) => notebooksService.lockNotebook(id, { password, passwordConfirmation }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: notebooksKeys.all });
        },
    });
};
