import { notebooksApi } from "../api/notebooksApi";
import { notebookAdapter } from "../adapters/notebookAdapter";
import { notebookNoteAdapter } from "../adapters/notebookNoteAdapter";

export const notebooksService = {
    async getNotebooks(filters = {}) {
        const { data } = await notebooksApi.getAll(filters);
        return notebookAdapter.toFrontendList(data);
    },

    async getNotebookById(id) {
        const { data } = await notebooksApi.getById(id);
        return notebookAdapter.toFrontend(data);
    },

    async createNotebook(formData) {
        const payload = notebookAdapter.toBackend(formData);
        const { data } = await notebooksApi.create(payload);
        return notebookAdapter.toFrontend(data);
    },

    async updateNotebook(id, formData) {
        const payload = notebookAdapter.toBackend(formData);
        const { data } = await notebooksApi.update(id, payload);
        return notebookAdapter.toFrontend(data);
    },

    async deleteNotebook(id) {
        const { data } = await notebooksApi.delete(id);
        return data?.data ?? data;
    },

    async reorderNotebooks(items) {
        const { data } = await notebooksApi.reorder(items);
        return data?.data ?? data;
    },

    async togglePin(id, isPinned) {
        const { data } = await notebooksApi.togglePin(id, { is_pinned: Boolean(isPinned) });
        return notebookAdapter.toFrontend(data);
    },

    async getTrashedNotebooks(filters = {}) {
        const { data } = await notebooksApi.getTrashed(filters);
        return notebookAdapter.toFrontendList(data);
    },

    async restoreNotebook(id) {
        const { data } = await notebooksApi.restore(id);
        return notebookAdapter.toFrontend(data);
    },

    async lockNotebook(id, { password, passwordConfirmation }) {
        const { data } = await notebooksApi.lock(id, {
            password,
            password_confirmation: passwordConfirmation,
        });
        return notebookAdapter.toFrontend(data);
    },

    async unlockNotebook(id, { password, permanent = false }) {
        const { data } = await notebooksApi.unlock(id, {
            password,
            permanent: Boolean(permanent),
        });
        return notebookAdapter.toFrontend(data);
    },

    // Subdominio Notas
    async createNote(notebookId, formData, unlockToken = null) {
        const payload = notebookNoteAdapter.toBackend(formData);
        const { data } = await notebooksApi.createNote(notebookId, payload, unlockToken);
        return notebookNoteAdapter.toFrontend(data);
    },

    async updateNote(notebookId, noteId, formData, unlockToken = null) {
        const payload = notebookNoteAdapter.toBackend(formData);
        const { data } = await notebooksApi.updateNote(notebookId, noteId, payload, unlockToken);
        return notebookNoteAdapter.toFrontend(data);
    },

    async deleteNote(notebookId, noteId) {
        const { data } = await notebooksApi.deleteNote(notebookId, noteId);
        return data?.data ?? data;
    },
};
