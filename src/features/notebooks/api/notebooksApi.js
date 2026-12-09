import { apiClient } from "@/config/axios";

export const notebooksApi = {
    // Libretas
    getAll: (params = {}) => apiClient.get("/notebooks", { params }),
    search: (payload = {}) => apiClient.post("/notebooks/search", payload),
    getById: (id) => apiClient.get(`/notebooks/${id}`),
    create: (payload) => apiClient.post("/notebooks", payload),
    update: (id, payload) => apiClient.put(`/notebooks/${id}`, payload),
    delete: (id) => apiClient.delete(`/notebooks/${id}`),
    reorder: (items) => apiClient.post("/notebooks/reorder", { items }),
    togglePin: (id, payload) => apiClient.patch(`/notebooks/${id}/pin`, payload),

    // Papelera
    getTrashed: (params = {}) => apiClient.get("/notebooks/trashed", { params }),
    restore: (id) => apiClient.post(`/notebooks/${id}/restore`),

    // Seguridad / Encriptación
    lock: (id, payload) => apiClient.post(`/notebooks/${id}/lock`, payload),
    unlock: (id, payload) => apiClient.post(`/notebooks/${id}/unlock`, payload),

    // Notas dentro de una libreta
    createNote: (notebookId, payload, unlockToken = null) =>
        apiClient.post(`/notebooks/${notebookId}/notes`, payload, {
            headers: unlockToken ? { "X-Notebook-Unlock-Token": unlockToken } : {},
        }),

    updateNote: (notebookId, noteId, payload, unlockToken = null) =>
        apiClient.put(`/notebooks/${notebookId}/notes/${noteId}`, payload, {
            headers: unlockToken ? { "X-Notebook-Unlock-Token": unlockToken } : {},
        }),

    deleteNote: (notebookId, noteId) => apiClient.delete(`/notebooks/${notebookId}/notes/${noteId}`),
    reorderNotes: (notebookId, items) => apiClient.post(`/notebooks/${notebookId}/notes/reorder`, { items }),
};
