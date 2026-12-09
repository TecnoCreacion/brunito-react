import { ENV } from "@/config/env";
import { createStockTransferModel } from "../models/stockTransferModel";

const resolveStorageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith("http://") || path.startsWith("https://")) return path;
    const baseApi = (ENV.API_URL || "").replace(/\/api\/?$/, "");
    return `${baseApi}/storage/${path.replace(/^\/+/, "")}`;
};

export const stockTransferAdapter = {
    toFrontend: (raw) => {
        if (!raw) return null;
        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;

        return createStockTransferModel({
            id: entity.id,
            companyId: entity.company_id ?? null,
            fromBranchId: entity.from_branch_id ?? null,
            toBranchId: entity.to_branch_id ?? null,
            code: entity.code ?? "",
            transferMode: entity.transfer_mode ?? "immediate",
            status: entity.status ?? "received",
            carrierName: entity.carrier_name ?? "",
            trackingNumber: entity.tracking_number ?? "",
            shippingCost: Number(entity.shipping_cost ?? 0),
            shippedAt: entity.shipped_at ?? null,
            receivedAt: entity.received_at ?? null,
            receiptUrl: entity.receipt_url ?? resolveStorageUrl(entity.receipt_path),
            notes: entity.notes ?? "",
            fromBranch: entity.from_branch ?? null,
            toBranch: entity.to_branch ?? null,
            creator: entity.creator ?? null,
            receiver: entity.receiver ?? null,
            items: (entity.items ?? []).map((item) => ({
                id: item.id,
                productId: item.product_id,
                quantitySent: Number(item.quantity_sent ?? 0),
                quantityReceived: item.quantity_received !== null ? Number(item.quantity_received) : null,
                unitCost: item.unit_cost !== null ? Number(item.unit_cost) : null,
                product: item.product ?? null,
            })),
            createdAt: entity.created_at ?? null,
        });
    },

    toFrontendList: (rawList) => {
        const items = Array.isArray(rawList) ? rawList : (rawList?.data ?? []);
        return items.map((item) => stockTransferAdapter.toFrontend(item)).filter(Boolean);
    },

    toBackendFormData: ({ companyId, formData }) => {
        const fd = new FormData();
        fd.append("company_id", String(companyId));
        fd.append("from_branch_id", String(formData.fromBranchId));
        fd.append("to_branch_id", String(formData.toBranchId));
        fd.append("transfer_mode", formData.transferMode ?? "immediate");

        if (formData.transferMode === "courier") {
            if (formData.carrierName) fd.append("carrier_name", formData.carrierName);
            if (formData.trackingNumber) fd.append("tracking_number", formData.trackingNumber);
            fd.append("shipping_cost", String(formData.shippingCost || 0));
        }

        if (formData.notes) fd.append("notes", formData.notes);
        if (formData.receipt instanceof File) {
            fd.append("receipt", formData.receipt);
        }

        (formData.items ?? []).forEach((item, index) => {
            fd.append(`items[${index}][product_id]`, String(item.productId));
            fd.append(`items[${index}][quantity]`, String(item.quantity));
        });

        return fd;
    },
};
