export const adaptExpenseFromApi = (raw) => {
    if (!raw) return null;

    return {
        id: raw.id,
        userId: raw.user_id,
        companyId: raw.company_id ?? null,
        title: raw.title || "",
        amount: Number(raw.amount ?? 0),
        taxes: Number(raw.taxes ?? 0),
        total: Number(raw.total ?? 0),
        currency: raw.currency || "CLP",
        expenseDate: raw.expense_date || "",
        isFixed: Boolean(raw.is_fixed),
        isReimbursable: Boolean(raw.is_reimbursable),
        isReimbursed: Boolean(raw.is_reimbursed),
        documentType: raw.document_type || "none",
        documentNumber: raw.document_number || "",
        status: raw.status || "paid",
        description: raw.description || "",
        category: raw.category ? { id: raw.category.id, name: raw.category.name } : null,
        store: raw.store ? { id: raw.store.id, name: raw.store.name } : null,
        bankCard: raw.bank_card ? { id: raw.bank_card.id, name: raw.bank_card.name } : null,
        bankAccount: raw.bank_account ? { id: raw.bank_account.id, name: raw.bank_account.name } : null,
        account: raw.account ? { id: raw.account.id, name: raw.account.name } : null,
    };
};

export const adaptMonthlySummaryFromApi = (raw = {}) => ({
    grandTotal: Number(raw.grand_total ?? 0),
    netTotal: Number(raw.net_total ?? 0),
    taxesTotal: Number(raw.taxes_total ?? 0),
    fixedTotal: Number(raw.fixed_total ?? 0),
    currentTotal: Number(raw.current_total ?? 0),
    pendingReimbursements: Number(raw.pending_reimbursements ?? 0),
    count: Number(raw.count ?? 0),
    fixedItems: Array.isArray(raw.fixed_items) ? raw.fixed_items.map(adaptExpenseFromApi) : [],
    byCategory: Array.isArray(raw.by_category)
        ? raw.by_category.map((item) => ({
              categoryId: item.category_id,
              name: item.category?.name || "Sin categoría",
              total: Number(item.total ?? 0),
              count: Number(item.count ?? 0),
          }))
        : [],
});

export const adaptAnnualPerformanceFromApi = (raw = []) => {
    const MONTH_LABELS = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

    return MONTH_LABELS.map((label, index) => {
        const monthNumber = index + 1;
        const found = Array.isArray(raw) ? raw.find((item) => Number(item.month) === monthNumber) : null;

        return {
            month: monthNumber,
            label,
            personalTotal: Number(found?.personal_total ?? 0),
            companyTotal: Number(found?.company_total ?? 0),
        };
    });
};
