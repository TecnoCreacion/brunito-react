import { recurringExpensesApi } from "../api/recurringExpensesApi";
import { recurringExpenseAdapter } from "../adapters/recurringExpenseAdapter";

const normalizePaidAt = (paidAt) => {
    if (!paidAt) return null;
    const raw = String(paidAt).trim().replace("T", " ");
    return raw.length === 16 ? `${raw}:00` : raw;
};

const buildPaymentPayload = (paymentForm = {}) => {
    const normalizedPaidAt = normalizePaidAt(paymentForm.paidAt);
    const derivedDate = normalizedPaidAt ? normalizedPaidAt.slice(0, 10) : paymentForm.expenseDate || new Date().toISOString().split("T")[0];

    const base = {
        amount: parseFloat(paymentForm.amount) || 0,
        ...(normalizedPaidAt ? { paid_at: normalizedPaidAt } : {}),
        expense_date: derivedDate,
        ...(paymentForm.storeId ? { store_id: Number(paymentForm.storeId) } : {}),
        ...(paymentForm.categoryId ? { category_id: Number(paymentForm.categoryId) } : {}),
        ...(paymentForm.accountId ? { account_id: Number(paymentForm.accountId) } : {}),
        ...(paymentForm.bankAccountId ? { bank_account_id: Number(paymentForm.bankAccountId) } : {}),
        ...(paymentForm.bankCardId ? { bank_card_id: Number(paymentForm.bankCardId) } : {}),
        ...(paymentForm.notes ? { notes: String(paymentForm.notes).trim() } : {}),
    };

    if (!(paymentForm.receiptFile instanceof File)) {
        return base;
    }

    const formData = new FormData();
    Object.entries(base).forEach(([key, value]) => {
        if (value === null || value === undefined) return;
        formData.append(key, String(value));
    });
    formData.append("receipt_file", paymentForm.receiptFile);

    return formData;
};

export const recurringExpenseService = {
    async getAll(params = {}) {
        const { data } = await recurringExpensesApi.getAll(params);
        return recurringExpenseAdapter.toFrontendList(data);
    },

    async getById(id) {
        const { data } = await recurringExpensesApi.getById(id);
        return recurringExpenseAdapter.toFrontend(data);
    },

    async create(formData) {
        const payload = recurringExpenseAdapter.toBackend(formData);
        const { data } = await recurringExpensesApi.create(payload);
        return recurringExpenseAdapter.toFrontend(data);
    },

    async update(id, formData) {
        const payload = recurringExpenseAdapter.toBackend(formData);
        const { data } = await recurringExpensesApi.update(id, payload);
        return recurringExpenseAdapter.toFrontend(data);
    },

    async delete(id) {
        const { data } = await recurringExpensesApi.delete(id);
        return recurringExpenseAdapter.toFrontend(data);
    },

    async pay({ id, paymentForm }) {
        const payload = buildPaymentPayload(paymentForm);
        const { data } = await recurringExpensesApi.pay(id, payload);
        return data?.data ?? data;
    },

    async getHistory(id) {
        const { data } = await recurringExpensesApi.getHistory(id);
        const items = Array.isArray(data) ? data : (data?.data ?? []);
        return items.map((item) => ({
            id: item.id,
            title: item.title ?? "",
            amount: Number(item.amount ?? item.total ?? 0),
            total: Number(item.total ?? item.amount ?? 0),
            currency: item.currency ?? "CLP",
            expenseDate: item.expense_date ?? "",
            expenseTime: item.expense_time ?? "",
            receiptPath: item.receipt_path ?? null,
            notes: item.description ?? "",
        }));
    },
};
