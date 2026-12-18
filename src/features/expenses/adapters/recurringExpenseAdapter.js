import { createRecurringExpenseModel } from "../models/recurringExpenseModel";
import { RECURRING_FREQUENCIES } from "../constants/recurringExpenseConstants";

export const recurringExpenseAdapter = {
    toFrontend: (raw) => {
        if (!raw) return null;

        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;

        return createRecurringExpenseModel({
            id: entity.id ?? null,
            userId: entity.user_id ?? null,
            companyId: entity.company_id ?? null,
            storeId: entity.store_id ?? null,
            categoryId: entity.category_id ?? null,
            accountId: entity.account_id ?? null,
            bankAccountId: entity.bank_account_id ?? null,
            bankCardId: entity.bank_card_id ?? null,
            title: entity.title ?? "",
            providerName: entity.provider_name ?? "",
            clientNumber: entity.client_number ?? "",
            description: entity.description ?? "",
            frequency: entity.frequency ?? RECURRING_FREQUENCIES.MONTHLY,
            dueDay: entity.due_day ?? null,
            isVariable: entity.is_variable ?? true,
            estimatedAmount: entity.estimated_amount ?? null,
            currency: entity.currency ?? "CLP",
            lastPaidAt: entity.last_paid_at ?? null,
            nextDueDate: entity.next_due_date ?? null,
            isOverdue: entity.is_overdue ?? false,
            isActive: entity.is_active ?? true,
            company: entity.company ? { id: entity.company.id, name: entity.company.name } : null,
            store: entity.store ? { id: entity.store.id, name: entity.store.name } : null,
            category: entity.category ? { id: entity.category.id, name: entity.category.name } : null,
            createdAt: entity.created_at ?? null,
        });
    },

    toFrontendList: (rawList) => {
        const items = Array.isArray(rawList) ? rawList : (rawList?.data ?? []);
        return items.map((item) => recurringExpenseAdapter.toFrontend(item)).filter(Boolean);
    },

    toBackend: (formData = {}) => {
        const isIrregular = formData.frequency === RECURRING_FREQUENCIES.IRREGULAR;

        return {
            company_id: formData.companyId ? Number(formData.companyId) : null,
            store_id: formData.storeId ? Number(formData.storeId) : null,
            category_id: formData.categoryId ? Number(formData.categoryId) : null,
            account_id: formData.accountId ? Number(formData.accountId) : null,
            bank_account_id: formData.bankAccountId ? Number(formData.bankAccountId) : null,
            bank_card_id: formData.bankCardId ? Number(formData.bankCardId) : null,
            title: String(formData.title ?? "").trim(),
            provider_name: formData.providerName ? String(formData.providerName).trim() : null,
            client_number: formData.clientNumber ? String(formData.clientNumber).trim() : null,
            description: formData.description ? String(formData.description).trim() : null,
            frequency: formData.frequency || RECURRING_FREQUENCIES.MONTHLY,
            due_day: !isIrregular && formData.dueDay !== "" && formData.dueDay !== null ? Number(formData.dueDay) : null,
            is_variable: Boolean(formData.isVariable ?? true),
            estimated_amount: formData.estimatedAmount !== "" && formData.estimatedAmount !== null ? parseFloat(formData.estimatedAmount) : null,
            next_due_date: !isIrregular && formData.nextDueDate ? formData.nextDueDate : null,
            is_active: Boolean(formData.isActive ?? true),
        };
    },
};
