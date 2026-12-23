export const createServiceOrderModel = (data = {}) => {
    const servicePrice = Number(data.servicePrice ?? 0);
    const materialsCost = Number(data.materialsCost ?? 0);

    return {
        id: data.id ?? null,
        companyId: data.companyId ?? null,
        branchId: data.branchId ?? null,
        clientId: data.clientId ?? null,
        serviceProductId: data.serviceProductId ?? null,
        createdBy: data.createdBy ?? null,
        code: data.code ?? "",
        title: data.title ?? "",
        description: data.description ?? "",
        serviceDate: data.serviceDate ?? "",
        status: data.status ?? "completed",
        servicePrice,
        materialsCost,
        estimatedProfit: Number(data.estimatedProfit ?? (servicePrice - materialsCost).toFixed(2)),
        deductStock: Boolean(data.deductStock ?? true),
        client: data.client ?? null,
        branch: data.branch ?? null,
        serviceProduct: data.serviceProduct ?? null,
        creator: data.creator ?? null,
        items: Array.isArray(data.items) ? data.items : [],
        createdAt: data.createdAt ?? null,
    };
};

export const INITIAL_SERVICE_ORDER_FORM = {
    branchId: "",
    clientId: "",
    serviceProductId: "",
    title: "",
    description: "",
    serviceDate: new Date().toISOString().slice(0, 10),
    status: "completed",
    servicePrice: "0",
    deductStock: true,
    items: [],
};
