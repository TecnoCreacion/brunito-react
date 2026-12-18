import { createExpenseModel } from "../models/expenseModel";

const formatTimeForUi = (rawTime) => (rawTime ? String(rawTime).slice(0, 5) : "");

export const expenseAdapter = {
    toFrontend(raw) {
        if (!raw) return null;

        const formattedTime = formatTimeForUi(raw.expense_time);

        return createExpenseModel({
            id: raw.id,
            recurringExpenseId: raw.recurring_expense_id ?? null,
            userId: raw.user_id,
            companyId: raw.company_id ?? null,
            expenseKind: raw.expense_kind || "operational",
            title: raw.title || "",
            amount: raw.amount,
            taxes: raw.taxes,
            total: raw.total,
            currency: raw.currency || "CLP",
            movementDate: raw.expense_date || "",
            movementTime: formattedTime,
            expenseDate: raw.expense_date || "",
            expenseTime: formattedTime,
            isFixed: Boolean(raw.is_fixed),
            recurrenceDay: raw.recurrence_day ?? null,
            isReimbursable: Boolean(raw.is_reimbursable),
            isReimbursed: Boolean(raw.is_reimbursed),
            documentType: raw.document_type || "none",
            documentNumber: raw.document_number || "",
            status: raw.status || "paid",
            description: raw.description || "",
            category: raw.category ? { id: raw.category.id, name: raw.category.name } : null,
            store: raw.store ? { id: raw.store.id, name: raw.store.name } : null,
            branch: raw.branch ? { id: raw.branch.id, name: raw.branch.name } : null,
            bankCard: raw.bank_card ? { id: raw.bank_card.id, name: raw.bank_card.name } : null,
            bankAccount: raw.bank_account ? { id: raw.bank_account.id, name: raw.bank_account.name } : null,
            account: raw.account ? { id: raw.account.id, name: raw.account.name } : null,
        });
    },

    toFrontendList(rawList) {
        if (!Array.isArray(rawList)) return [];
        return rawList.map((item) => this.toFrontend(item));
    },

    toBackend(formData = {}) {
        const companyId = formData.company_id ? Number(formData.company_id) : null;
        const isFixed = Boolean(formData.is_fixed ?? formData.isFixed);
        const rawRecurrenceDay = formData.recurrence_day ?? formData.recurrenceDay;

        return {
            company_id: companyId,
            category_id: formData.category_id ? Number(formData.category_id) : null,
            store_id: formData.store_id ? Number(formData.store_id) : null,
            branch_id: formData.branch_id ? Number(formData.branch_id) : null,
            account_id: formData.account_id ? Number(formData.account_id) : null,
            bank_account_id: formData.bank_account_id ? Number(formData.bank_account_id) : null,
            bank_card_id: formData.bank_card_id ? Number(formData.bank_card_id) : null,
            title: String(formData.title || "").trim(),
            amount: Number(formData.amount || 0),
            taxes: Number(formData.taxes || 0),
            expense_date: formData.expense_date ?? formData.expenseDate,
            expense_time: formData.expense_time ?? formData.expenseTime ?? null,
            is_fixed: isFixed,
            recurrence_day: isFixed && rawRecurrenceDay ? Number(rawRecurrenceDay) : null,
            document_type: formData.document_type ?? formData.documentType ?? "none",
            document_number: formData.document_number ?? formData.documentNumber ?? null,
            is_reimbursable: companyId !== null && Boolean(formData.is_reimbursable ?? formData.isReimbursable),
            status: formData.status || "paid",
            description: formData.description || null,
        };
    },
};
