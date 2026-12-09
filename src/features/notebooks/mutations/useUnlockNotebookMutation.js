import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notebooksService } from "../services/notebooksService";
import { notebooksKeys } from "../queries/notebooksKeys";

export const useUnlockNotebookMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, password, permanent = false }) => notebooksService.unlockNotebook(id, { password, permanent }),
        onSuccess: (_, { permanent }) => {
            if (permanent) {
                queryClient.invalidateQueries({ queryKey: notebooksKeys.all });
            }
        },
    });
};
