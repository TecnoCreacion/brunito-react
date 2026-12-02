import { useNotebooksQuery } from "../queries/useNotebooksQuery";
import { useReorderNotebooksMutation } from "../mutations/useReorderNotebooksMutation";
import { useCreateNotebookMutation } from "../mutations/useCreateNotebookMutation";
import { useUpdateNotebookMutation } from "../mutations/useUpdateNotebookMutation";
import { useDeleteNotebookMutation } from "../mutations/useDeleteNotebookMutation";
import { useTrashedNotebooksQuery } from "../queries/useTrashedNotebooksQuery";
import { useRestoreNotebookMutation } from "../mutations/useRestoreNotebookMutation";
import { useTogglePinMutation } from "../mutations/useTogglePinMutation";

export const useNotebooks = ({ userId = null, filters = {}, enableTrashed = false } = {}) => {
    const { data: notebooks = [], isLoading, isError, refetch } = useNotebooksQuery({ userId, filters });
    const {
        data: trashedNotebooks = [],
        isLoading: isTrashed,
        isError: isTrashedError,
    } = useTrashedNotebooksQuery({
        enabled: enableTrashed,
        userId,
    });

    const { mutateAsync: reorderNotebooks } = useReorderNotebooksMutation();
    const { mutateAsync: createNotebook, isPending: isCreating } = useCreateNotebookMutation();
    const { mutateAsync: updateNotebook, isPending: isUpdating } = useUpdateNotebookMutation();
    const { mutateAsync: deleteNotebook, isPending: isDeleting } = useDeleteNotebookMutation();
    const { mutateAsync: restoreNotebook, isPending: isRestoring } = useRestoreNotebookMutation();
    const { mutateAsync: togglePinMutate, isPending: isTogglingPin } = useTogglePinMutation();

    const handleReorder = async (items) => {
        const payload = items.map((item, index) => ({
            id: item.id,
            position: index,
        }));

        return await reorderNotebooks(payload);
    };

    const handleTogglePin = async ({ id, isPinned }) => {
        return await togglePinMutate({
            id,
            isPinned: isPinned,
        });
    };

    return {
        notebooks,
        isLoading,
        isError,
        refetch,

        isCreating,
        isUpdating,
        isDeleting,
        isTogglingPin,
        isRestoring,

        createNotebook,
        updateNotebook,
        deleteNotebook,
        togglePin: handleTogglePin,
        handleReorder,

        trashedNotebooks,
        isTrashed,
        isTrashedError,
        restoreNotebook,
    };
};
