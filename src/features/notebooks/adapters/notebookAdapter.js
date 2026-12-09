import { createNotebookModel } from "../models/notebookModel";
import { notebookNoteAdapter } from "./notebookNoteAdapter";

export const notebookAdapter = {
    toFrontend: (raw) => {
        if (!raw) return null;
        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;

        return createNotebookModel({
            id: entity.id,
            userId: entity.user_id ?? entity.userId ?? null,
            title: entity.title ?? "",
            description: entity.description ?? "",
            colorTheme: entity.color_theme ?? entity.colorTheme ?? "yellow-lined",
            size: entity.size ?? "md",
            position: Number(entity.position ?? 0),
            isPinned: Boolean(entity.is_pinned ?? entity.isPinned ?? false),
            isLocked: Boolean(entity.is_locked ?? entity.isLocked ?? false),
            lockedAt: entity.locked_at ?? entity.lockedAt ?? null,
            unlockToken: entity.unlock_token ?? entity.unlockToken ?? null,
            authorName: entity.user?.name ?? entity.user_name ?? entity.authorName ?? "Usuario",
            user: entity.user
                ? {
                      id: entity.user.id,
                      name: entity.user.name,
                      email: entity.user.email,
                  }
                : null,
            notes: Array.isArray(entity.notes) ? notebookNoteAdapter.toFrontendList(entity.notes) : [],
            createdAt: entity.created_at ?? entity.createdAt ?? null,
            updatedAt: entity.updated_at ?? entity.updatedAt ?? null,
        });
    },

    toFrontendList: (rawList) => {
        const items = Array.isArray(rawList) ? rawList : (rawList?.data?.data ?? rawList?.data ?? []);
        return items.map((item) => notebookAdapter.toFrontend(item)).filter(Boolean);
    },

    toBackend: (formData) => ({
        ...(formData.title !== undefined ? { title: String(formData.title).trim() } : {}),
        ...(formData.description !== undefined ? { description: formData.description ? String(formData.description).trim() : null } : {}),
        ...(formData.colorTheme !== undefined || formData.color_theme !== undefined ? { color_theme: formData.colorTheme ?? formData.color_theme } : {}),
        ...(formData.size !== undefined ? { size: formData.size } : {}),
        ...(formData.position !== undefined ? { order: Number(formData.position) } : {}),
        ...(formData.isPinned !== undefined ? { is_pinned: Boolean(formData.isPinned) } : {}),
    }),
};
