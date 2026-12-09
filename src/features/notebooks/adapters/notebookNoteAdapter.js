import { createNotebookNoteModel } from "../models/notebookNoteModel";

export const notebookNoteAdapter = {
    toFrontend: (raw) => {
        if (!raw) return null;
        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;

        return createNotebookNoteModel({
            id: entity.id,
            notebookId: entity.notebook_id ?? entity.notebookId ?? null,
            title: entity.title ?? "",
            content: entity.content ?? entity.description ?? "",
            position: Number(entity.position ?? 0),
            isCompleted: Boolean(entity.is_completed ?? entity.isCompleted ?? false),
            createdAt: entity.created_at ?? entity.createdAt ?? null,
            updatedAt: entity.updated_at ?? entity.updatedAt ?? null,
        });
    },

    toFrontendList: (rawList) => {
        const items = Array.isArray(rawList) ? rawList : (rawList?.data ?? []);
        return items.map((item) => notebookNoteAdapter.toFrontend(item)).filter(Boolean);
    },

    toBackend: (formData) => ({
        title: String(formData.title ?? "").trim(),
        content: formData.content !== undefined && formData.content !== null ? String(formData.content) : null,
        ...(formData.position !== undefined ? { order: Number(formData.position) } : {}),
        ...(formData.isCompleted !== undefined ? { is_completed: Boolean(formData.isCompleted) } : {}),
    }),
};
