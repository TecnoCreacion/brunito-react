import { apiClient } from "@/config/axios";

export const plannersApi = {
    // Eventos del Calendario
    getAll: (params = {}) => apiClient.get("/planners", { params }),
    search: (payload = {}) => apiClient.post("/planners/search", payload),
    getById: (id, params = {}) => apiClient.get(`/planners/${id}`, { params }),
    create: (payload) => apiClient.post("/planners", payload),
    update: (id, payload) => apiClient.put(`/planners/${id}`, payload),
    delete: (id) => apiClient.delete(`/planners/${id}`),
    reorder: (payload) => apiClient.put("/planners/reorder", payload),

    // Tareas Fijas y Programación Semanal
    getFixedTasks: (params = {}) => apiClient.get("/planner-fixed-tasks", { params }),
    searchFixedTasks: (payload = {}) => apiClient.post("/planner-fixed-tasks/search", payload),
    createFixedTask: (payload) => apiClient.post("/planner-fixed-tasks", payload),
    updateFixedTask: (id, payload) => apiClient.put(`/planner-fixed-tasks/${id}`, payload),
    deleteFixedTask: (id) => apiClient.delete(`/planner-fixed-tasks/${id}`),
    scheduleWeek: (payload) => apiClient.post("/planner-fixed-tasks/schedule-week/tasks", payload),

    // Etiquetas del Planner
    getTags: (params = {}) => apiClient.get("/planner-tags", { params }),
    searchTags: (payload = {}) => apiClient.post("/planner-tags/search", payload),
    createTag: (payload) => apiClient.post("/planner-tags", payload),
    deleteTag: (id) => apiClient.delete(`/planner-tags/${id}`),

    // Etiquetas del important dates
    getImportantDates: () => apiClient.get("/planner-important-dates"),
    createImportantDate: (payload) => apiClient.post("/planner-important-dates", payload),
    updateImportantDate: (id, payload) => apiClient.put(`/planner-important-dates/${id}`, payload),
    deleteImportantDate: (id) => apiClient.delete(`/planner-important-dates/${id}`),
};
