import { companiesApi } from "../api/companiesApi";
import { companyAdapter } from "../adapters/companyAdapter";
import { companyPositionAdapter } from "../adapters/companyPositionAdapter";
import { companyMemberAdapter } from "../adapters/companyMemberAdapter";

export const companyService = {
    // Catálogo maestro de permisos
    async getPermissionsCatalog() {
        const { data } = await companiesApi.getPermissionsCatalog();
        return Array.isArray(data?.data) ? data.data : [];
    },

    // Empresas
    async getCompanies() {
        const { data } = await companiesApi.getAll();
        return companyAdapter.toFrontendList(data);
    },

    async searchCompanies(params) {
        const { data } = await companiesApi.search(params);
        return companyAdapter.toFrontendList(data);
    },

    async getCompanyById(id) {
        const { data } = await companiesApi.getById(id);
        return companyAdapter.toFrontend(data);
    },

    async createCompany(formData) {
        const payload = companyAdapter.toBackend(formData);
        const { data } = await companiesApi.create(payload);
        return companyAdapter.toFrontend(data);
    },

    async updateCompany(id, formData) {
        const payload = companyAdapter.toBackend(formData);
        const { data } = await companiesApi.update(id, payload);
        return companyAdapter.toFrontend(data);
    },

    async deleteCompany(id) {
        const { data } = await companiesApi.delete(id);
        return companyAdapter.toFrontend(data);
    },

    // Cargos y Permisos por Empresa
    async getPositions(companyId) {
        const { data } = await companiesApi.getPositions(companyId);
        return companyPositionAdapter.toFrontendList(data);
    },

    async createPosition(companyId, formData) {
        const payload = companyPositionAdapter.toBackend(formData);
        const { data } = await companiesApi.createPosition(companyId, payload);
        return companyPositionAdapter.toFrontend(data);
    },

    async updatePosition(companyId, positionId, formData) {
        const payload = companyPositionAdapter.toBackend(formData);
        const { data } = await companiesApi.updatePosition(companyId, positionId, payload);
        return companyPositionAdapter.toFrontend(data);
    },

    async deletePosition(companyId, positionId) {
        const { data } = await companiesApi.deletePosition(companyId, positionId);
        return companyPositionAdapter.toFrontend(data);
    },

    // Miembros por Empresa
    async getMembers(companyId) {
        const { data } = await companiesApi.getMembers(companyId);
        return companyMemberAdapter.toFrontendList(data);
    },

    async addMember(companyId, formData) {
        const payload = companyMemberAdapter.toBackend(formData);
        const { data } = await companiesApi.addMember(companyId, payload);
        return companyMemberAdapter.toFrontend(data);
    },

    async updateMember(companyId, userId, formData) {
        const payload = companyMemberAdapter.toBackend(formData);
        const { data } = await companiesApi.updateMember(companyId, userId, payload);
        return companyMemberAdapter.toFrontend(data);
    },

    async removeMember(companyId, userId) {
        await companiesApi.removeMember(companyId, userId);
        return userId;
    },
};
