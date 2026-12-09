export const createStockTransferModel = (raw = {}) => ({
    id: raw.id ?? null,
    companyId: raw.companyId ?? null,
    fromBranchId: raw.fromBranchId ?? null,
    toBranchId: raw.toBranchId ?? null,
    code: raw.code ?? "",
    transferMode: raw.transferMode ?? "immediate", // 'immediate' | 'courier'
    status: raw.status ?? "received", // 'in_transit' | 'received' | 'canceled'
    carrierName: raw.carrierName ?? "",
    trackingNumber: raw.trackingNumber ?? "",
    shippingCost: Number(raw.shippingCost ?? 0),
    shippedAt: raw.shippedAt ?? null,
    receivedAt: raw.receivedAt ?? null,
    receiptUrl: raw.receiptUrl ?? null,
    notes: raw.notes ?? "",
    fromBranch: raw.fromBranch ?? null,
    toBranch: raw.toBranch ?? null,
    creator: raw.creator ?? null,
    receiver: raw.receiver ?? null,
    items: Array.isArray(raw.items) ? raw.items : [],
    createdAt: raw.createdAt ?? null,
});

export const INITIAL_TRANSFER_FORM = {
    fromBranchId: "",
    toBranchId: "",
    transferMode: "immediate",
    carrierName: "",
    trackingNumber: "",
    shippingCost: "0",
    notes: "",
    receipt: null,
    items: [{ productId: "", quantity: "1" }],
};
