import { productsApi } from "../api/productsApi";
import { productAdapter } from "../adapters/productAdapter";
import { stockMovementAdapter } from "../adapters/stockMovementAdapter";
import { stockTransferAdapter } from "../adapters/stockTransferAdapter";

export const productService = {
    // Catálogo de Productos
    async getProducts(params = {}) {
        const { data } = await productsApi.getProducts(params);
        return productAdapter.toFrontendList(data);
    },

    async getProductById(id) {
        const { data } = await productsApi.getProductById(id);
        return productAdapter.toFrontend(data);
    },

    async createProduct({ companyId, formData }) {
        const payload = productAdapter.toBackendFormData({ companyId, formData, isUpdate: false });
        const { data } = await productsApi.createProduct(payload);
        return productAdapter.toFrontend(data);
    },

    async updateProduct({ id, companyId, formData }) {
        const payload = productAdapter.toBackendFormData({ companyId, formData, isUpdate: true });
        const { data } = await productsApi.updateProduct(id, payload);
        return productAdapter.toFrontend(data);
    },

    async deleteProduct(id) {
        const { data } = await productsApi.deleteProduct(id);
        return productAdapter.toFrontend(data);
    },

    async cloneProduct({ id, cloneForm }) {
        const payload = productAdapter.toCloneBackend(cloneForm);
        const { data } = await productsApi.cloneProduct(id, payload);
        return productAdapter.toFrontend(data);
    },

    async setCoverImage({ productId, imageId }) {
        const { data } = await productsApi.setCoverImage(productId, imageId);
        return productAdapter.toFrontend(data);
    },

    async deleteProductImage({ productId, imageId }) {
        const { data } = await productsApi.deleteProductImage(productId, imageId);
        return productAdapter.toFrontend(data);
    },

    // Kardex / Movimientos
    async getMovements(params = {}) {
        const { data } = await productsApi.getMovements(params);
        return stockMovementAdapter.toFrontendList(data);
    },

    async createMovement({ companyId, formData }) {
        const payload = stockMovementAdapter.toBackendFormData({ companyId, formData });
        const { data } = await productsApi.createMovement(payload);
        return stockMovementAdapter.toFrontend(data);
    },

    // Traspasos y Envíos
    async getTransfers(params = {}) {
        const { data } = await productsApi.getTransfers(params);
        return stockTransferAdapter.toFrontendList(data);
    },

    async createTransfer({ companyId, formData }) {
        const payload = stockTransferAdapter.toBackendFormData({ companyId, formData });
        const { data } = await productsApi.createTransfer(payload);
        return stockTransferAdapter.toFrontend(data);
    },

    async confirmTransferReceipt(transferId) {
        const { data } = await productsApi.confirmTransferReceipt(transferId);
        return stockTransferAdapter.toFrontend(data);
    },

    async cancelTransfer(transferId) {
        const { data } = await productsApi.cancelTransfer(transferId);
        return stockTransferAdapter.toFrontend(data);
    },
};
