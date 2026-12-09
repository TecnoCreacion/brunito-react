import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notebooksService } from "../services/notebooksService";
import { notebooksKeys } from "../queries/notebooksKeys";

export const useReorderNotebooksMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (items) => notebooksService.reorderNotebooks(items),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: notebooksKeys.lists() });
        },
    });
};
