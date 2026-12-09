import { useCreateNoteMutation } from "../mutations/useCreateNoteMutation";
import { useUpdateNoteMutation } from "../mutations/useUpdateNoteMutation";
import { useDeleteNoteMutation } from "../mutations/useDeleteNoteMutation";

export const useNotes = () => {
    const { mutateAsync: createNote, isPending: isCreatingNote } = useCreateNoteMutation();
    const { mutateAsync: updateNote, isPending: isUpdatingNote } = useUpdateNoteMutation();
    const { mutateAsync: deleteNote, isPending: isDeletingNote } = useDeleteNoteMutation();

    return {
        createNote,
        updateNote,
        deleteNote,
        isCreatingNote,
        isUpdatingNote,
        isDeletingNote,
        isSavingNote: isCreatingNote || isUpdatingNote,
    };
};
