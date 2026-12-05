import { apiClient as axios } from "@/config/axios";

export const companiesApi = {
    // Catálogo maestro de permisos agrupados por módulo
    getPermissionsCatalog: () => axios.get("/companies/permissions-catalog"),

    // CRUD Empresas
    getAll: () => axios.get("/companies"),
    search: (params) => axios.post("/companies/search", params),
    getById: (id) => axios.get(`/companies/${id}`),
    create: (payload) => axios.post("/companies", payload),
    update: (id, payload) => axios.put(`/companies/${id}`, payload),
    delete: (id) => axios.delete(`/companies/${id}`),

    // Cargos y Permisos por Empresa
    getPositions: (companyId) => axios.get(`/companies/${companyId}/positions`),
    createPosition: (companyId, payload) => axios.post(`/companies/${companyId}/positions`, payload),
    updatePosition: (companyId, positionId, payload) => axios.put(`/companies/${companyId}/positions/${positionId}`, payload),
    deletePosition: (companyId, positionId) => axios.delete(`/companies/${companyId}/positions/${positionId}`),

    // Miembros por Empresa
    getMembers: (companyId) => axios.get(`/companies/${companyId}/members`),
    addMember: (companyId, payload) => axios.post(`/companies/${companyId}/members`, payload),
    updateMember: (companyId, userId, payload) => axios.put(`/companies/${companyId}/members/${userId}`, payload),
    removeMember: (companyId, userId) => axios.delete(`/companies/${companyId}/members/${userId}`),
};
