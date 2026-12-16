import { apiClient } from "@/config/axios";

export const familiesApi = {
    getAll: () => apiClient.get("/families"),
    getById: (id) => apiClient.get(`/families/${id}`),
    create: (payload) => apiClient.post("/families", payload),
    update: (id, payload) => apiClient.put(`/families/${id}`, payload),
    delete: (id) => apiClient.delete(`/families/${id}`),

    // Integrantes
    addMember: (familyId, payload) => apiClient.post(`/families/${familyId}/members`, payload),
    updateMember: (familyId, memberId, payload) => apiClient.put(`/families/${familyId}/members/${memberId}`, payload),
    removeMember: (familyId, memberId) => apiClient.delete(`/families/${familyId}/members/${memberId}`),
    resendInvitation: (familyId, memberId) => apiClient.post(`/families/${familyId}/members/${memberId}/resend`),

    // Árbol Genealógico (Uniones y Filiaciones)
    createUnion: (familyId, payload) => apiClient.post(`/families/${familyId}/unions`, payload),
    deleteUnion: (familyId, unionId) => apiClient.delete(`/families/${familyId}/unions/${unionId}`),
    createFiliation: (familyId, payload) => apiClient.post(`/families/${familyId}/filiations`, payload),
    deleteFiliation: (familyId, filiationId) => apiClient.delete(`/families/${familyId}/filiations/${filiationId}`),
};
