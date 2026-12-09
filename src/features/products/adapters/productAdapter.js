import { ENV } from "@/config/env";
import { createProductModel } from "../models/productModel";

const resolveStorageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith("http://") || path.startsWith("https://")) return path;
    const baseApi = (ENV.API_URL || "").replace(/\/api\/?$/, "");
    return `${baseApi}/storage/${path.replace(/^\/+/, "")}`;
};

export const productAdapter = {
    toFrontend: (raw) => {
        if (!raw) return null;
        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;

        const images = (entity.images ?? []).map((img) => ({
            id: img.id,
            path: img.path,
            url: img.url ?? resolveStorageUrl(img.path),
            originalName: img.original_name ?? "",
            isCover: Boolean(img.is_cover),
            sortOrder: Number(img.sort_order ?? 0),
        }));

        const coverImage = images.find((i) => i.isCover) ?? images[0] ?? null;

        const stocks = (entity.stocks ?? []).map((s) => ({
            id: s.id,
            branchId: s.branch_id,
            quantity: Number(s.quantity ?? 0),
            minStock: Number(s.min_stock ?? 0),
            location: s.location ?? "",
            branch: s.branch
                ? {
                      id: s.branch.id,
                      name: s.branch.name,
                      code: s.branch.code ?? "",
                      isMain: Boolean(s.branch.is_main),
                  }
                : null,
        }));

        const totalStock = stocks.reduce((acc, item) => acc + item.quantity, 0);

        return createProductModel({
            id: entity.id,
            companyId: entity.company_id ?? null,
            branchId: entity.branch_id ?? null,
            originBranchId: entity.origin_branch_id ?? entity.branch_id ?? null,
            clonedFromId: entity.cloned_from_id ?? null,
            sku: entity.sku ?? "",
            barcode: entity.barcode ?? entity.bar_code ?? "",
            name: entity.name ?? "",
            brand: entity.brand ?? "",
            unit: entity.unit ?? entity.measurement_unit ?? "unidad",
            productType: entity.product_type ?? "merchandise",
            priceSale: Number(entity.price_sale ?? 0),
            pricePurchase: Number(entity.price_purchase ?? 0),
            description: entity.description ?? "",
            status: Boolean(entity.status ?? true),
            isPublished: Boolean(entity.is_published ?? false),
            originBranch: entity.origin_branch
                ? {
                      id: entity.origin_branch.id,
                      name: entity.origin_branch.name,
                      code: entity.origin_branch.code ?? "",
                      isMain: Boolean(entity.origin_branch.is_main),
                  }
                : null,
            clonedFrom: entity.cloned_from
                ? {
                      id: entity.cloned_from.id,
                      name: entity.cloned_from.name,
                      sku: entity.cloned_from.sku ?? "",
                  }
                : null,
            images,
            stocks,
            prices: (entity.prices ?? []).map((p) => ({
                id: p.id,
                branchId: p.branch_id,
                price: Number(p.price ?? 0),
                priceCost: p.price_cost !== null ? Number(p.price_cost) : null,
                status: Boolean(p.status ?? true),
            })),
            coverImageUrl: coverImage?.url ?? null,
            totalStock,
            createdAt: entity.created_at ?? null,
        });
    },

    toFrontendList: (rawList) => {
        const items = Array.isArray(rawList) ? rawList : (rawList?.data ?? []);
        return items.map((item) => productAdapter.toFrontend(item)).filter(Boolean);
    },

    toBackendFormData: ({ companyId, formData, isUpdate = false }) => {
        const fd = new FormData();

        if (isUpdate) {
            fd.append("_method", "PUT");
        }

        if (companyId) fd.append("company_id", String(companyId));
        if (formData.branchId) fd.append("branch_id", String(formData.branchId));
        if (formData.sku !== undefined) fd.append("sku", formData.sku ?? "");
        if (formData.barcode !== undefined) fd.append("barcode", formData.barcode ?? "");
        fd.append("name", formData.name ?? "");
        if (formData.brand !== undefined) fd.append("brand", formData.brand ?? "");
        fd.append("unit", formData.unit ?? "unidad");
        fd.append("product_type", formData.productType ?? "merchandise");

        if (formData.price !== "" && formData.price !== null && formData.price !== undefined) {
            fd.append("price", String(formData.price));
        }
        if (formData.priceCost !== "" && formData.priceCost !== null && formData.priceCost !== undefined) {
            fd.append("price_cost", String(formData.priceCost));
        }
        if (!isUpdate && formData.initialStock !== "" && formData.initialStock !== undefined) {
            fd.append("initial_stock", String(formData.initialStock));
        }
        if (formData.minStock !== "" && formData.minStock !== undefined) {
            fd.append("min_stock", String(formData.minStock));
        }
        if (formData.location !== undefined) {
            fd.append("location", formData.location ?? "");
        }
        if (formData.description !== undefined) {
            fd.append("description", formData.description ?? "");
        }

        fd.append("status", formData.status ? "1" : "0");
        fd.append("is_published", formData.isPublished ? "1" : "0");

        if (Array.isArray(formData.images)) {
            formData.images.forEach((file) => {
                if (file instanceof File) {
                    fd.append("images[]", file);
                }
            });
        }

        return fd;
    },

    toCloneBackend: (cloneForm) => ({
        target_branch_id: Number(cloneForm.targetBranchId),
        name: cloneForm.name || undefined,
        sku: cloneForm.sku || undefined,
        initial_stock: Number(cloneForm.initialStock ?? 0),
        copy_prices: Boolean(cloneForm.copyPrices ?? true),
        copy_images: Boolean(cloneForm.copyImages ?? true),
    }),
};
