export const PRODUCT_TYPES = [
    { value: "merchandise", label: "Mercadería para venta" },
    { value: "supply", label: "Insumo interno de empresa" },
];

export const PRODUCT_UNITS = [
    { value: "unidad", label: "Unidad (un)" },
    { value: "caja", label: "Caja" },
    { value: "paquete", label: "Paquete" },
    { value: "kg", label: "Kilogramo (kg)" },
    { value: "gr", label: "Gramo (gr)" },
    { value: "lt", label: "Litro (lt)" },
    { value: "mt", label: "Metro (mt)" },
];

export const MOVEMENT_TYPES = {
    PURCHASE: "purchase",
    SALE: "sale",
    ADJUSTMENT: "adjustment",
    TRANSFER_OUT: "transfer_out",
    TRANSFER_IN: "transfer_in",
};

export const MOVEMENT_TYPE_META = {
    purchase: { label: "Compra a proveedor", badge: "bg-success-lt text-success", sign: "+" },
    sale: { label: "Venta a cliente", badge: "bg-primary-lt text-primary", sign: "-" },
    adjustment: { label: "Ajuste manual", badge: "bg-warning-lt text-warning", sign: "±" },
    transfer_out: { label: "Salida por traspaso", badge: "bg-orange-lt text-orange", sign: "-" },
    transfer_in: { label: "Entrada por traspaso", badge: "bg-teal-lt text-teal", sign: "+" },
};

export const DOCUMENT_TYPES = [
    { value: "none", label: "Sin documento" },
    { value: "invoice", label: "Factura" },
    { value: "receipt", label: "Boleta / Comprobante" },
    { value: "guide", label: "Guía de despacho" },
    { value: "ticket", label: "Ticket interno" },
    { value: "other", label: "Otro" },
];

export const TRANSFER_MODES = [
    { value: "immediate", label: "Traspaso inmediato (interno)" },
    { value: "courier", label: "Envío por mensajería / encomienda" },
];

export const TRANSFER_STATUS_META = {
    in_transit: { label: "En tránsito", badge: "bg-warning-lt text-warning" },
    received: { label: "Recepcionado", badge: "bg-success-lt text-success" },
    canceled: { label: "Anulado", badge: "bg-danger-lt text-danger" },
};

export const PRODUCT_PERMISSIONS = {
    VIEW: "products.view",
    CREATE: "products.create",
    UPDATE: "products.update",
    DELETE: "products.delete",
    STOCK_MANAGE: "products.stock.manage",
    STOCK_TRANSFER: "products.stock.transfer",
};
