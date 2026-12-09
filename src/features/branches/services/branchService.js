import { branchesApi } from "../api/branchesApi";
import { branchAdapter } from "../adapters/branchAdapter";
import { storeAdapter } from "../adapters/storeAdapter";

export const branchService = {
    async getBranchesByCompany(companyId) {
        const { data } = await branchesApi.getByCompany(companyId);
        return branchAdapter.toFrontendList(data);
    },

    async getBranchById(companyId, branchId) {
        const { data } = await branchesApi.getById(companyId, branchId);
        return branchAdapter.toFrontend(data);
    },

    async createBranch(companyId, formData) {
        const payload = branchAdapter.toBackend(formData);
        const { data } = await branchesApi.create(companyId, payload);
        return branchAdapter.toFrontend(data);
    },

    async updateBranch(companyId, branchId, formData) {
        const payload = branchAdapter.toBackend(formData);
        const { data } = await branchesApi.update(companyId, branchId, payload);
        return branchAdapter.toFrontend(data);
    },

    async deleteBranch(companyId, branchId) {
        await branchesApi.delete(companyId, branchId);
        return branchId;
    },

    async assignStaff(companyId, branchId, { userId, isPrimary = false, isActive = true }) {
        const { data } = await branchesApi.assignStaff(companyId, branchId, {
            user_id: Number(userId),
            is_primary: Boolean(isPrimary),
            is_active: Boolean(isActive),
        });
        return branchAdapter.toFrontend(data);
    },

    async removeStaff(companyId, branchId, userId) {
        const { data } = await branchesApi.removeStaff(companyId, branchId, userId);
        return branchAdapter.toFrontend(data);
    },

    async getCompanyStores(companyId) {
        const { data } = await branchesApi.getStores({ company_id: companyId });
        return storeAdapter.toFrontendList(data);
    },
};
