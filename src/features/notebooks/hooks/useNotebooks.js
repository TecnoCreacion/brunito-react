import { useNotebooksQuery } from "../queries/useNotebooksQuery";
import { useTrashedNotebooksQuery } from "../queries/useTrashedNotebooksQuery";
import { useCreateNotebookMutation } from "../mutations/useCreateNotebookMutation";
import { useUpdateNotebookMutation } from "../mutations/useUpdateNotebookMutation";
import { useDeleteNotebookMutation } from "../mutations/useDeleteNotebookMutation";
import { useRestoreNotebookMutation } from "../mutations/useRestoreNotebookMutation";
import { useReorderNotebooksMutation } from "../mutations/useReorderNotebooksMutation";
import { useTogglePinMutation } from "../mutations/useTogglePinMutation";
import { useLockNotebookMutation } from "../mutations/useLockNotebookMutation";
import { useUnlockNotebookMutation } from "../mutations/useUnlockNotebookMutation";

export const useNotebooks = ({ userId = null, filters = {}, enableTrashed = false } = {}) => {
    const { data: notebooks = [], isLoading, isError, refetch } = useNotebooksQuery({ userId, filters });
    const {
        data: trashedNotebooks = [],
        isLoading: isTrashed,
        isError: isTrashedError,
    } = useTrashedNotebooksQuery({
        userId,
        enabled: enableTrashed,
    });

    const { mutateAsync: createNotebook, isPending: isCreating } = useCreateNotebookMutation();
    const { mutateAsync: updateNotebook, isPending: isUpdating } = useUpdateNotebookMutation();
    const { mutateAsync: deleteNotebook, isPending: isDeleting } = useDeleteNotebookMutation();
    const { mutateAsync: restoreNotebook, isPending: isRestoring } = useRestoreNotebookMutation();
    const { mutateAsync: reorderNotebooks } = useReorderNotebooksMutation();
    const { mutateAsync: togglePinMutate, isPending: isTogglingPin } = useTogglePinMutation();
    const { mutateAsync: lockNotebook, isPending: isLocking } = useLockNotebookMutation();
    const { mutateAsync: unlockNotebook, isPending: isUnlocking } = useUnlockNotebookMutation();

    const handleReorder = async (items) => {
        const payload = items.map((item, index) => ({
            id: item.id,
            position: index,
        }));
        return await reorderNotebooks(payload);
    };

    const togglePin = async ({ id, isPinned }) => {
        return await togglePinMutate({
            id,
            isPinned: Boolean(isPinned),
        });
    };

    return {
        notebooks,
        isLoading,
        isError,
        refetch,

        trashedNotebooks,
        isTrashed,
        isTrashedError,

        createNotebook,
        updateNotebook,
        deleteNotebook,
        restoreNotebook,
        handleReorder,
        togglePin,
        lockNotebook,
        unlockNotebook,

        isCreating,
        isUpdating,
        isDeleting,
        isRestoring,
        isTogglingPin,
        isLocking,
        isUnlocking,
    };
};
