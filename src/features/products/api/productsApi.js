import { apiClient } from "@/config/axios";

export const productsApi = {
    // Catálogo de Productos
    getProducts: (params = {}) => apiClient.get("/products", { params }),
    searchProducts: (payload = {}) => apiClient.post("/products/search", payload),
    getProductById: (id) => apiClient.get(`/products/${id}`),
    createProduct: (formData) =>
        apiClient.post("/products", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        }),
    updateProduct: (id, formData) =>
        apiClient.post(`/products/${id}`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
        }),
    deleteProduct: (id) => apiClient.delete(`/products/${id}`),

    // Clonación e Imágenes
    cloneProduct: (id, payload) => apiClient.post(`/products/${id}/clone`, payload),
    setCoverImage: (productId, imageId) => apiClient.post(`/products/${productId}/images/${imageId}/cover`),
    deleteProductImage: (productId, imageId) => apiClient.delete(`/products/${productId}/images/${imageId}`),

    // Kardex / Movimientos de Stock
    getMovements: (params = {}) => apiClient.get("/stock-movements", { params }),
    searchMovements: (payload = {}) => apiClient.post("/stock-movements/search", payload),
    createMovement: (formData) =>
        apiClient.post("/stock-movements", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        }),

    // Traspasos y Envíos entre Sucursales
    getTransfers: (params = {}) => apiClient.get("/stock-transfers", { params }),
    createTransfer: (formData) =>
        apiClient.post("/stock-transfers", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        }),
    confirmTransferReceipt: (transferId) => apiClient.post(`/stock-transfers/${transferId}/receive`),
    cancelTransfer: (transferId) => apiClient.post(`/stock-transfers/${transferId}/cancel`),
};
