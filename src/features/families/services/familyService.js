import { familiesApi } from "../api/familiesApi";
import { familyAdapter } from "../adapters/familyAdapter";

export const familyService = {
    async getFamilies() {
        const { data } = await familiesApi.getAll();
        return familyAdapter.toFrontendList(data);
    },

    async getFamilyById(id) {
        const { data } = await familiesApi.getById(id);
        return familyAdapter.toFrontend(data);
    },

    async createFamily(formData) {
        const payload = familyAdapter.familyToBackend(formData);
        const { data } = await familiesApi.create(payload);
        return familyAdapter.toFrontend(data);
    },

    async updateFamily(id, formData) {
        const payload = familyAdapter.familyToBackend(formData);
        const { data } = await familiesApi.update(id, payload);
        return familyAdapter.toFrontend(data);
    },

    async deleteFamily(id) {
        await familiesApi.delete(id);
        return id;
    },

    async addMember(familyId, formData) {
        const payload = familyAdapter.memberToBackend(formData);
        const { data } = await familiesApi.addMember(familyId, payload);
        return {
            member: familyAdapter.memberToFrontend(data),
            message: data?.message ?? "Integrante agregado correctamente.",
        };
    },

    async updateMember(familyId, memberId, formData) {
        const payload = familyAdapter.memberToBackend(formData);
        const { data } = await familiesApi.updateMember(familyId, memberId, payload);
        return {
            member: familyAdapter.memberToFrontend(data),
            message: data?.message ?? "Integrante actualizado correctamente.",
        };
    },

    async removeMember(familyId, memberId) {
        await familiesApi.removeMember(familyId, memberId);
        return memberId;
    },

    async resendInvitation(familyId, memberId) {
        const { data } = await familiesApi.resendInvitation(familyId, memberId);
        return {
            member: familyAdapter.memberToFrontend(data),
            message: data?.message ?? "Solicitud reenviada.",
        };
    },

    async createUnion(familyId, payload) {
        const { data } = await familiesApi.createUnion(familyId, {
            partner_a_id: Number(payload.partner_a_id),
            partner_b_id: Number(payload.partner_b_id),
            union_type: payload.union_type || "partnership",
            start_date: payload.start_date || null,
            end_date: payload.end_date || null,
        });
        return data;
    },

    async deleteUnion(familyId, unionId) {
        await familiesApi.deleteUnion(familyId, unionId);
        return unionId;
    },

    async createFiliation(familyId, payload) {
        const { data } = await familiesApi.createFiliation(familyId, {
            union_id: payload.union_id ? Number(payload.union_id) : null,
            parent_member_ids: Array.isArray(payload.parent_member_ids) ? payload.parent_member_ids.map(Number) : [],
            child_member_id: Number(payload.child_member_id),
            filiation_type: payload.filiation_type || "biological",
        });
        return data;
    },

    async deleteFiliation(familyId, filiationId) {
        await familiesApi.deleteFiliation(familyId, filiationId);
        return filiationId;
    },
};
