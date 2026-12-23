import { createServiceOrderModel } from "../models/serviceOrderModel";
import { createServiceOrderItemModel } from "../models/serviceOrderItemModel";

export const serviceOrderAdapter = {
    itemToFrontend(raw) {
        if (!raw) return null;

        return createServiceOrderItemModel({
            id: raw.id,
            serviceOrderId: raw.service_order_id,
            productId: raw.product_id,
            stockMovementId: raw.stock_movement_id,
            quantity: raw.quantity,
            unit: raw.unit,
            unitCost: raw.unit_cost,
            totalCost: raw.total_cost,
            product: raw.product ?? null,
        });
    },

    toFrontend(raw) {
        if (!raw) return null;
        const entity = raw?.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;

        const items = Array.isArray(entity.items) ? entity.items.map((item) => this.itemToFrontend(item)).filter(Boolean) : [];

        return createServiceOrderModel({
            id: entity.id,
            companyId: entity.company_id,
            branchId: entity.branch_id,
            clientId: entity.client_id,
            serviceProductId: entity.service_product_id,
            createdBy: entity.created_by,
            code: entity.code,
            title: entity.title,
            description: entity.description,
            serviceDate: entity.service_date,
            status: entity.status,
            servicePrice: entity.service_price,
            materialsCost: entity.materials_cost,
            estimatedProfit: entity.estimated_profit,
            deductStock: entity.deduct_stock,
            client: entity.client ?? null,
            branch: entity.branch ?? null,
            serviceProduct: entity.service_product ?? null,
            creator: entity.creator ?? null,
            items,
            createdAt: entity.created_at,
        });
    },

    toFrontendList(rawResponse) {
        const list = Array.isArray(rawResponse?.data) ? rawResponse.data : Array.isArray(rawResponse) ? rawResponse : [];

        return list.map((item) => this.toFrontend(item)).filter(Boolean);
    },

    toBackend(formData, companyId) {
        const validItems = Array.isArray(formData.items)
            ? formData.items
                  .filter((item) => item.productId && Number(item.quantity) > 0)
                  .map((item) => ({
                      product_id: Number(item.productId),
                      quantity: Number(item.quantity),
                      unit: item.unit || "unidad",
                      unit_cost: item.unitCost !== "" && item.unitCost !== undefined ? Number(item.unitCost) : 0,
                  }))
            : [];

        return {
            company_id: Number(companyId ?? formData.companyId),
            branch_id: formData.branchId ? Number(formData.branchId) : null,
            client_id: Number(formData.clientId),
            service_product_id: formData.serviceProductId ? Number(formData.serviceProductId) : null,
            title: String(formData.title ?? "").trim(),
            description: formData.description?.trim() || null,
            service_date: formData.serviceDate,
            status: formData.status || "completed",
            service_price: Number(formData.servicePrice ?? 0),
            deduct_stock: Boolean(formData.deductStock ?? true),
            items: validItems,
        };
    },
};
