import { servicesApi } from "../api/servicesApi";
import { serviceOrderAdapter } from "../adapters/serviceOrderAdapter";

export const serviceOrderService = {
    async getServiceOrders(filters = {}) {
        const params = {};
        if (filters.companyId) params.company_id = filters.companyId;
        if (filters.branchId) params.branch_id = filters.branchId;
        if (filters.clientId) params.client_id = filters.clientId;
        if (filters.status) params.status = filters.status;

        const { data } = await servicesApi.getAll(params);
        return serviceOrderAdapter.toFrontendList(data);
    },

    async getServiceOrderById(id) {
        const { data } = await servicesApi.getById(id);
        return serviceOrderAdapter.toFrontend(data);
    },

    async createServiceOrder(formData, companyId) {
        const payload = serviceOrderAdapter.toBackend(formData, companyId);
        const { data } = await servicesApi.create(payload);
        return serviceOrderAdapter.toFrontend(data);
    },

    async updateServiceOrder(id, formData, companyId) {
        const payload = serviceOrderAdapter.toBackend(formData, companyId);
        const { data } = await servicesApi.update(id, payload);
        return serviceOrderAdapter.toFrontend(data);
    },

    async deleteServiceOrder(id) {
        await servicesApi.delete(id);
        return id;
    },
};
