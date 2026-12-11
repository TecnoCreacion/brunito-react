import { plannersApi } from "../api/plannersApi";
import { plannerAdapter } from "../adapters/plannerAdapter";
import { plannerFixedTaskAdapter } from "../adapters/plannerFixedTaskAdapter";
import { plannerTagAdapter } from "../adapters/plannerTagAdapter";
import { plannerImportantDateAdapter } from "../adapters/plannerImportantDateAdapter";

export const plannerService = {
    // --- EVENTOS ---
    async getPlanners(userId, filters = {}) {
        const { data } = await plannersApi.search({
            with: ["tags", "fixedTask"],
            where: {
                ...(userId ? { user_id: userId } : {}),
                ...(filters.where || {}),
            },
            orderBy: { start_date: "ASC" },
            limit: 5000,
            ...filters,
        });
        return plannerAdapter.toFrontendList(data);
    },

    async getPlannerById(id, params = { with: ["tags", "fixedTask"] }) {
        const { data } = await plannersApi.getById(id, params);
        return plannerAdapter.toFrontend(data);
    },

    async createPlanner(formData) {
        const payload = plannerAdapter.toBackend(formData);
        const { data } = await plannersApi.create(payload);
        return plannerAdapter.toFrontend(data);
    },

    async updatePlanner(id, formData) {
        const payload = plannerAdapter.toBackend(formData);
        const { data } = await plannersApi.update(id, payload);
        return plannerAdapter.toFrontend(data);
    },

    async deletePlanner(id) {
        const { data } = await plannersApi.delete(id);
        return data?.data ?? data;
    },

    async reorderEvents({ dateKey, orderedIds }) {
        const { data } = await plannersApi.reorder({
            date: dateKey,
            ordered_ids: orderedIds,
        });
        return data?.data ?? data;
    },

    // --- TAREAS FIJAS ---
    async getFixedTasks(userId) {
        const { data } = await plannersApi.searchFixedTasks({
            with: ["rules", "tags"],
            where: userId ? { user_id: userId } : {},
        });
        return plannerFixedTaskAdapter.toFrontendList(data);
    },

    async createFixedTask(formData) {
        const payload = plannerFixedTaskAdapter.toBackend(formData);
        const { data } = await plannersApi.createFixedTask(payload);
        return plannerFixedTaskAdapter.toFrontend(data);
    },

    async updateFixedTask(id, formData) {
        const payload = plannerFixedTaskAdapter.toBackend(formData);
        const { data } = await plannersApi.updateFixedTask(id, payload);
        return plannerFixedTaskAdapter.toFrontend(data);
    },

    async deleteFixedTask(id) {
        const { data } = await plannersApi.deleteFixedTask(id);
        return data?.data ?? data;
    },

    async scheduleTasksForWeek({ weekNumber, isoYear, taskIds }) {
        const { data } = await plannersApi.scheduleWeek({
            week_number: weekNumber,
            iso_year: isoYear,
            task_ids: taskIds,
        });
        return plannerAdapter.toFrontendList(data);
    },

    // --- ETIQUETAS ---
    async getTags(userId) {
        const { data } = await plannersApi.searchTags({
            where: {
                ...(userId ? { user_id: userId } : {}),
                status: 1,
            },
            orderBy: { name: "ASC" },
        });
        return plannerTagAdapter.toFrontendList(data);
    },

    async createTag(formData) {
        const payload = plannerTagAdapter.toBackend(formData);
        const { data } = await plannersApi.createTag(payload);
        return plannerTagAdapter.toFrontend(data);
    },

    async deleteTag(id) {
        const { data } = await plannersApi.deleteTag(id);
        return data?.data ?? data;
    },

    // --- FECHAS IMPORTANTES ---
    async getImportantDates() {
        const { data } = await plannersApi.getImportantDates();
        return plannerImportantDateAdapter.toFrontendList(data);
    },

    async createImportantDate(formData) {
        const payload = plannerImportantDateAdapter.toBackend(formData);
        const { data } = await plannersApi.createImportantDate(payload);
        return plannerImportantDateAdapter.toFrontend(data);
    },

    async updateImportantDate(id, formData) {
        const payload = plannerImportantDateAdapter.toBackend(formData);
        const { data } = await plannersApi.updateImportantDate(id, payload);
        return plannerImportantDateAdapter.toFrontend(data);
    },

    async deleteImportantDate(id) {
        const { data } = await plannersApi.deleteImportantDate(id);
        return data;
    },
};
