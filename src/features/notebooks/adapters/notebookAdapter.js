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

    toBackend: (data = {}) => {
        const payload = {};

        if (data.title !== undefined) payload.title = String(data.title).trim();
        if (data.description !== undefined) payload.description = data.description ? String(data.description).trim() : null;
        if (data.colorTheme !== undefined || data.color_theme !== undefined) {
            payload.color_theme = data.colorTheme ?? data.color_theme;
        }
        if (data.size !== undefined) payload.size = data.size;
        if (data.position !== undefined) payload.order = Number(data.position);
        if (data.isPinned !== undefined || data.is_pinned !== undefined) {
            payload.is_pinned = Boolean(data.isPinned ?? data.is_pinned);
        }

        return payload;
    },
};
