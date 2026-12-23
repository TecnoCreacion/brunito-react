export const createServiceOrderItemModel = (data = {}) => {
    const quantity = Number(data.quantity ?? 0);
    const unitCost = Number(data.unitCost ?? 0);

    return {
        id: data.id ?? null,
        serviceOrderId: data.serviceOrderId ?? null,
        productId: data.productId ?? null,
        stockMovementId: data.stockMovementId ?? null,
        quantity,
        unit: data.unit ?? "unidad",
        unitCost,
        totalCost: Number(data.totalCost ?? Number((quantity * unitCost).toFixed(2))),
        product: data.product ?? null,
    };
};

export const INITIAL_SERVICE_ITEM_ROW = {
    productId: "",
    quantity: "1",
    unit: "unidad",
    unitCost: "0",
};
