import { createClientModel } from "../models/clientModel";

export const clientAdapter = {
    toFrontend(raw) {
        if (!raw) return null;
        const item = raw?.data ?? raw;

        return createClientModel({
            id: item.id,
            companyId: item.company_id,
            userId: item.user_id,
            country: item.country,
            identifier: item.identifier,
            name: item.name,
            contactPerson: item.contact_person,
            email: item.email,
            phone: item.phone,
            address: item.address,
            notes: item.notes,
            status: item.status,
            createdAt: item.created_at,
        });
    },

    toFrontendList(rawResponse) {
        const list = Array.isArray(rawResponse?.data) ? rawResponse.data : Array.isArray(rawResponse) ? rawResponse : [];

        return list.map((item) => this.toFrontend(item));
    },

    toBackend(formData, companyId) {
        return {
            company_id: Number(companyId ?? formData.companyId),
            country: formData.country?.trim() || "Chile",
            identifier: formData.identifier?.trim() || null,
            name: formData.name?.trim(),
            contact_person: formData.contactPerson?.trim() || null,
            email: formData.email?.trim() || null,
            phone: formData.phone?.trim() || null,
            address: formData.address?.trim() || null,
            notes: formData.notes?.trim() || null,
            status: Boolean(formData.status ?? true),
        };
    },
};
