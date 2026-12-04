export const COMPANY_PERMISSIONS = {
    UPDATE: "companies.update",
    DELETE: "companies.delete",
    MEMBERS_MANAGE: "companies.members.manage",
    POSITIONS_MANAGE: "companies.positions.manage",
    EXPENSES_VIEW: "expenses.view",
    EXPENSES_CREATE: "expenses.create",
    EXPENSES_UPDATE: "expenses.update",
    EXPENSES_DELETE: "expenses.delete",
};

export const COMPANY_CURRENCIES = [
    { value: "CLP", label: "CLP - Peso Chileno" },
    { value: "USD", label: "USD - Dólar Estadounidense" },
    { value: "EUR", label: "EUR - Euro" },
    { value: "PEN", label: "PEN - Sol Peruano" },
    { value: "ARS", label: "ARS - Peso Argentino" },
    { value: "MXN", label: "MXN - Peso Mexicano" },
];
