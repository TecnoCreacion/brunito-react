import { clientsApi } from "../api/clientsApi";
import { clientAdapter } from "../adapters/clientAdapter";

export const clientService = {
    async getClients(filters = {}) {
        const params = {};
        if (filters.companyId) params.company_id = filters.companyId;
        if (filters.search) params.search = filters.search;
        if (filters.status !== undefined && filters.status !== "") {
            params.status = filters.status;
        }

        const { data } = await clientsApi.getAll(params);
        return clientAdapter.toFrontendList(data);
    },

    async getClientById(id) {
        const { data } = await clientsApi.getById(id);
        return clientAdapter.toFrontend(data);
    },

    async createClient(formData, companyId) {
        const payload = clientAdapter.toBackend(formData, companyId);
        const { data } = await clientsApi.create(payload);
        return clientAdapter.toFrontend(data);
    },

    async updateClient(id, formData, companyId) {
        const payload = clientAdapter.toBackend(formData, companyId);
        const { data } = await clientsApi.update(id, payload);
        return clientAdapter.toFrontend(data);
    },

    async deleteClient(id) {
        await clientsApi.delete(id);
        return id;
    },
};
