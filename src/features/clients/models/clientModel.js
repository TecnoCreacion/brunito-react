export const createClientModel = (data = {}) => ({
    id: data.id ?? null,
    companyId: data.companyId ?? null,
    userId: data.userId ?? null,
    country: data.country ?? "Chile",
    identifier: data.identifier ?? "",
    name: data.name ?? "",
    contactPerson: data.contactPerson ?? "",
    email: data.email ?? "",
    phone: data.phone ?? "",
    address: data.address ?? "",
    notes: data.notes ?? "",
    status: Boolean(data.status ?? true),
    createdAt: data.createdAt ?? null,
});

export const INITIAL_CLIENT_FORM = {
    country: "Chile",
    identifier: "",
    name: "",
    contactPerson: "",
    email: "",
    phone: "",
    address: "",
    notes: "",
    status: true,
};
