export const createNotebookNoteModel = (data = {}) => ({
    id: data.id ?? null,
    notebookId: data.notebookId ?? null,
    title: data.title ?? "",
    content: data.content ?? "",
    position: Number(data.position ?? 0),
    isCompleted: Boolean(data.isCompleted ?? false),
    createdAt: data.createdAt ?? null,
    updatedAt: data.updatedAt ?? null,
});

export const INITIAL_NOTE_FORM = {
    title: "",
    content: "",
};
