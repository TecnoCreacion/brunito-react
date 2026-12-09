import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notebooksService } from "../services/notebooksService";
import { notebooksKeys } from "../queries/notebooksKeys";

export const useTogglePinMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, isPinned }) => notebooksService.togglePin(id, isPinned),
        onSuccess: (_, { id }) => {
            queryClient.invalidateQueries({ queryKey: notebooksKeys.lists() });
            queryClient.invalidateQueries({ queryKey: notebooksKeys.detail(id) });
        },
    });
};
