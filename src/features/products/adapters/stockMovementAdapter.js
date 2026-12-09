import { ENV } from "@/config/env";
import { createStockMovementModel } from "../models/stockMovementModel";

const resolveStorageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith("http://") || path.startsWith("https://")) return path;
    const baseApi = (ENV.API_URL || "").replace(/\/api\/?$/, "");
    return `${baseApi}/storage/${path.replace(/^\/+/, "")}`;
};

export const stockMovementAdapter = {
    toFrontend: (raw) => {
        if (!raw) return null;
        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;

        return createStockMovementModel({
            id: entity.id,
            companyId: entity.company_id ?? null,
            branchId: entity.branch_id ?? null,
            productId: entity.product_id ?? null,
            storeId: entity.store_id ?? null,
            stockTransferId: entity.stock_transfer_id ?? null,
            movementType: entity.movement_type ?? "purchase",
            quantity: Number(entity.quantity ?? 0),
            stockBefore: Number(entity.stock_before ?? 0),
            stockAfter: Number(entity.stock_after ?? 0),
            unitPrice: entity.unit_price !== null && entity.unit_price !== undefined ? Number(entity.unit_price) : null,
            totalAmount: entity.total_amount !== null && entity.total_amount !== undefined ? Number(entity.total_amount) : null,
            currency: entity.currency ?? "CLP",
            documentType: entity.document_type ?? "none",
            documentNumber: entity.document_number ?? "",
            receiptUrl: entity.receipt_url ?? resolveStorageUrl(entity.receipt_path),
            customerName: entity.customer_name ?? "",
            notes: entity.notes ?? "",
            movementDate: entity.movement_date ?? "",
            product: entity.product ?? null,
            branch: entity.branch ?? null,
            store: entity.store ?? null,
            user: entity.user ?? null,
            createdAt: entity.created_at ?? null,
        });
    },

    toFrontendList: (rawList) => {
        const items = Array.isArray(rawList) ? rawList : (rawList?.data ?? []);
        return items.map((item) => stockMovementAdapter.toFrontend(item)).filter(Boolean);
    },

    toBackendFormData: ({ companyId, formData }) => {
        const fd = new FormData();
        fd.append("company_id", String(companyId));
        fd.append("branch_id", String(formData.branchId));
        fd.append("product_id", String(formData.productId));
        if (formData.storeId) fd.append("store_id", String(formData.storeId));
        fd.append("movement_type", formData.movementType);
        fd.append("quantity", String(formData.quantity));

        if (formData.unitPrice !== "" && formData.unitPrice !== null && formData.unitPrice !== undefined) {
            fd.append("unit_price", String(formData.unitPrice));
        }
        fd.append("document_type", formData.documentType ?? "none");
        if (formData.documentNumber) fd.append("document_number", formData.documentNumber);
        if (formData.customerName) fd.append("customer_name", formData.customerName);
        if (formData.movementDate) fd.append("movement_date", formData.movementDate);
        fd.append("record_as_expense", formData.recordAsExpense ? "1" : "0");
        if (formData.notes) fd.append("notes", formData.notes);

        if (formData.receipt instanceof File) {
            fd.append("receipt", formData.receipt);
        }

        return fd;
    },
};
