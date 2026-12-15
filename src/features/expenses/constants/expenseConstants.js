export const ANNUAL_PERIOD_VALUE = 0;

export const FINANCE_MONTHS = [
    { value: ANNUAL_PERIOD_VALUE, label: "Anual (Todo el año)" },
    { value: 1, label: "Enero" },
    { value: 2, label: "Febrero" },
    { value: 3, label: "Marzo" },
    { value: 4, label: "Abril" },
    { value: 5, label: "Mayo" },
    { value: 6, label: "Junio" },
    { value: 7, label: "Julio" },
    { value: 8, label: "Agosto" },
    { value: 9, label: "Septiembre" },
    { value: 10, label: "Octubre" },
    { value: 11, label: "Noviembre" },
    { value: 12, label: "Diciembre" },
];

export const SHORT_MONTH_LABELS = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

export const EXPENSE_DOCUMENT_TYPES = [
    { value: "none", label: "Sin documento" },
    { value: "receipt", label: "Boleta" },
    { value: "invoice", label: "Factura" },
    { value: "ticket", label: "Comprobante" },
    { value: "other", label: "Otro" },
];
