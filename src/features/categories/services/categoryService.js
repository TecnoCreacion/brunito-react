import { categoriesApi } from "../api/categoriesApi";
import { categoryAdapter } from "../adapters/categoryAdapter";

export const categoryService = {
    async getAll(params = {}) {
        const { data } = await categoriesApi.getAll(params);
        return categoryAdapter.toFrontendList(data);
    },

    async getById(id) {
        const { data } = await categoriesApi.getById(id);
        return categoryAdapter.toFrontend(data);
    },

    async create(formData) {
        const payload = categoryAdapter.toBackend(formData);
        const { data } = await categoriesApi.create(payload);
        return categoryAdapter.toFrontend(data);
    },

    async update(id, formData) {
        const payload = categoryAdapter.toBackend(formData);
        const { data } = await categoriesApi.update(id, payload);
        return categoryAdapter.toFrontend(data);
    },

    async delete(id) {
        const { data } = await categoriesApi.delete(id);
        return categoryAdapter.toFrontend(data);
    },
};
