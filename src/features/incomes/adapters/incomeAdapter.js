import { createIncomeModel } from "../models/incomeModel";

const formatTimeForUi = (rawTime) => (rawTime ? String(rawTime).slice(0, 5) : "");

export const incomeAdapter = {
    toFrontend(raw) {
        if (!raw) return null;

        const formattedTime = formatTimeForUi(raw.income_time);

        return createIncomeModel({
            id: raw.id,
            userId: raw.user_id,
            companyId: raw.company_id ?? null,
            incomeKind: raw.income_kind || "other",
            title: raw.title || "",
            amount: raw.amount,
            taxes: raw.taxes,
            total: raw.total,
            currency: raw.currency || "CLP",
            movementDate: raw.income_date || "",
            movementTime: formattedTime,
            incomeDate: raw.income_date || "",
            incomeTime: formattedTime,
            isRecurring: Boolean(raw.is_recurring),
            recurrenceDay: raw.recurrence_day ?? null,
            documentType: raw.document_type || "none",
            documentNumber: raw.document_number || "",
            status: raw.status || "received",
            description: raw.description || "",
            category: raw.category ? { id: raw.category.id, name: raw.category.name } : null,
            branch: raw.branch ? { id: raw.branch.id, name: raw.branch.name } : null,
            bankAccount: raw.bank_account ? { id: raw.bank_account.id, name: raw.bank_account.name } : null,
            account: raw.account ? { id: raw.account.id, name: raw.account.name } : null,
        });
    },

    toFrontendList(rawList) {
        if (!Array.isArray(rawList)) return [];
        return rawList.map((item) => this.toFrontend(item));
    },

    toBackend(formData = {}) {
        const isRecurring = Boolean(formData.is_recurring ?? formData.isRecurring);
        const rawRecurrenceDay = formData.recurrence_day ?? formData.recurrenceDay;

        return {
            company_id: formData.company_id ? Number(formData.company_id) : null,
            category_id: formData.category_id ? Number(formData.category_id) : null,
            branch_id: formData.branch_id ? Number(formData.branch_id) : null,
            account_id: formData.account_id ? Number(formData.account_id) : null,
            bank_account_id: formData.bank_account_id ? Number(formData.bank_account_id) : null,
            income_kind: formData.income_kind ?? formData.incomeKind ?? "other",
            title: String(formData.title || "").trim(),
            amount: Number(formData.amount || 0),
            taxes: Number(formData.taxes || 0),
            income_date: formData.income_date ?? formData.incomeDate,
            income_time: formData.income_time ?? formData.incomeTime ?? null,
            is_recurring: isRecurring,
            recurrence_day: isRecurring && rawRecurrenceDay ? Number(rawRecurrenceDay) : null,
            document_type: formData.document_type ?? formData.documentType ?? "none",
            document_number: formData.document_number ?? formData.documentNumber ?? null,
            status: formData.status || "received",
            description: formData.description || null,
        };
    },
};
