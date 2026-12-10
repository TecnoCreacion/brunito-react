export const DEBT_PERMISSIONS = {
    VIEW: "debts.view",
    CREATE: "debts.create",
    UPDATE: "debts.update",
    DELETE: "debts.delete",
};

export const CREDITOR_TYPES = [
    { value: "bank", label: "Banco / Financiera" },
    { value: "credit_card", label: "Tarjeta de Crédito" },
    { value: "supplier", label: "Proveedor / Comercio" },
    { value: "person", label: "Persona / Préstamo Directo" },
    { value: "other", label: "Otro Acreedor" },
];

export const PAYMENT_MODES = [
    { value: "installments", label: "En Cuotas Programadas" },
    { value: "abonos", label: "Abonos Libres (Sin cuotas fijas)" },
];

export const DEBT_STATUS_META = {
    pending: { label: "Pendiente", badgeClass: "bg-yellow-lt text-yellow" },
    partial: { label: "En Curso", badgeClass: "bg-azure-lt text-azure" },
    paid: { label: "Saldada", badgeClass: "bg-green-lt text-green" },
    expired: { label: "Vencida", badgeClass: "bg-red-lt text-red" },
    canceled: { label: "Cancelada", badgeClass: "bg-secondary-lt text-secondary" },
};

export const INSTALLMENT_STATUS_META = {
    pending: { label: "Pendiente", badgeClass: "bg-yellow-lt text-yellow" },
    partial: { label: "Abono Parcial", badgeClass: "bg-azure-lt text-azure" },
    paid: { label: "Pagada", badgeClass: "bg-green-lt text-green" },
    expired: { label: "Vencida", badgeClass: "bg-red-lt text-red" },
};

export const CALCULATION_SOURCE_LABELS = {
    manual: "Valor ingresado manualmente",
    formula: "Calculado con tasa e interés",
    historical_estimate: "Estimado según historial del acreedor",
};
