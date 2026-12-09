export const createNotebookModel = (data = {}) => ({
    id: data.id ?? null,
    userId: data.userId ?? null,
    title: data.title ?? "",
    description: data.description ?? "",
    colorTheme: data.colorTheme ?? "yellow-lined",
    size: data.size ?? "md",
    position: Number(data.order ?? 0),
    isPinned: Boolean(data.isPinned ?? false),
    isLocked: Boolean(data.isLocked ?? false),
    lockedAt: data.lockedAt ?? null,
    unlockToken: data.unlockToken ?? null,
    authorName: data.authorName ?? "Usuario",
    user: data.user ?? null,
    notes: Array.isArray(data.notes) ? data.notes : [],
    createdAt: data.createdAt ?? null,
    updatedAt: data.updatedAt ?? null,
});

export const INITIAL_NOTEBOOK_FORM = {
    title: "Nueva Libreta Adhesiva",
    description: "Escribe tus notas aquí...",
    colorTheme: "yellow-lined",
    size: "md",
};
