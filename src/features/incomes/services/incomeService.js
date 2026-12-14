import { incomeApi } from "../api/incomeApi";
import { incomeAdapter } from "../adapters/incomeAdapter";

export const incomeService = {
    async getIncomes(filters = {}) {
        const { data } = await incomeApi.getIncomes(filters);
        const rawList = data?.data?.data ?? data?.data ?? [];
        return incomeAdapter.toFrontendList(rawList);
    },

    async createIncome(formData) {
        const payload = incomeAdapter.toBackend(formData);
        const { data } = await incomeApi.createIncome(payload);
        return incomeAdapter.toFrontend(data?.data ?? data);
    },

    async updateIncome(id, formData) {
        const payload = incomeAdapter.toBackend(formData);
        const { data } = await incomeApi.updateIncome(id, payload);
        return incomeAdapter.toFrontend(data?.data ?? data);
    },

    async deleteIncome(id) {
        const { data } = await incomeApi.deleteIncome(id);
        return data?.data ?? data;
    },
};
