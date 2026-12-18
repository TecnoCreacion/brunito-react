import { debtsApi } from "../api/debtsApi";
import { debtAdapter } from "../adapters/debtAdapter";
import { debtHistoryAdapter } from "../adapters/debtHistoryAdapter";

const normalizePaidAt = (paidAt) => {
    if (!paidAt) return null;
    const raw = String(paidAt).trim().replace("T", " ");
    // Si viene como "YYYY-MM-DD HH:mm", agregar ":00" para MySQL DATETIME
    return raw.length === 16 ? `${raw}:00` : raw;
};

const buildPaymentPayload = (paymentForm = {}, includeInstallmentId = false) => {
    const normalizedPaidAt = normalizePaidAt(paymentForm.paidAt);
    const derivedPaidDate = normalizedPaidAt ? normalizedPaidAt.slice(0, 10) : paymentForm.paidDate || new Date().toISOString().split("T")[0];

    const base = {
        ...(includeInstallmentId && paymentForm.installmentId ? { installment_id: Number(paymentForm.installmentId) } : {}),
        ...(paymentForm.amount !== undefined && paymentForm.amount !== "" ? { amount: parseFloat(paymentForm.amount) || 0 } : {}),
        ...(normalizedPaidAt ? { paid_at: normalizedPaidAt } : {}),
        paid_date: derivedPaidDate,
        register_expense: Boolean(paymentForm.registerExpense ?? true),
        ...(paymentForm.paymentMethod ? { payment_method: String(paymentForm.paymentMethod).trim() } : {}),
        ...(paymentForm.categoryId ? { category_id: Number(paymentForm.categoryId) } : {}),
        ...(paymentForm.accountId ? { account_id: Number(paymentForm.accountId) } : {}),
        ...(paymentForm.bankAccountId ? { bank_account_id: Number(paymentForm.bankAccountId) } : {}),
        ...(paymentForm.bankCardId ? { bank_card_id: Number(paymentForm.bankCardId) } : {}),
        ...(paymentForm.paymentReference ? { payment_reference: String(paymentForm.paymentReference).trim() } : {}),
        ...(paymentForm.notes ? { notes: String(paymentForm.notes).trim() } : {}),
    };

    if (!(paymentForm.receiptFile instanceof File)) {
        return base;
    }

    const formData = new FormData();
    Object.entries(base).forEach(([key, value]) => {
        if (value === null || value === undefined) return;
        formData.append(key, typeof value === "boolean" ? (value ? "1" : "0") : String(value));
    });
    formData.append("receipt_file", paymentForm.receiptFile);

    return formData;
};

export const debtService = {
    async getDebts(params = {}) {
        const { data } = await debtsApi.getDebts(params);
        return debtAdapter.toFrontendList(data);
    },

    async getSummary(params = {}) {
        const { data } = await debtsApi.getSummary(params);
        return debtAdapter.toSummaryFrontend(data);
    },

    async getDebtById(id) {
        const { data } = await debtsApi.getDebtById(id);
        return debtAdapter.toFrontend(data);
    },

    async simulateDebt(formData) {
        const payload = debtAdapter.toSimulationBackend(formData);
        const { data } = await debtsApi.simulateDebt(payload);
        const raw = data?.data ?? data;

        return {
            amount: Number(raw.amount ?? 0),
            interestRate: raw.interest_rate !== null ? Number(raw.interest_rate) : null,
            bankFees: Number(raw.bank_fees ?? 0),
            taxes: Number(raw.taxes ?? 0),
            total: Number(raw.total ?? 0),
            installmentNumber: raw.installment_number ?? null,
            installmentAmount: raw.installment_amount !== null ? Number(raw.installment_amount) : null,
            calculationSource: raw.calculation_source ?? "formula",
        };
    },

    async createDebt(formData) {
        const payload = debtAdapter.toBackend(formData);
        const { data } = await debtsApi.createDebt(payload);
        return debtAdapter.toFrontend(data);
    },

    async updateDebt(id, formData) {
        const payload = debtAdapter.toBackend(formData);
        const { data } = await debtsApi.updateDebt(id, payload);
        return debtAdapter.toFrontend(data);
    },

    async deleteDebt(id) {
        const { data } = await debtsApi.deleteDebt(id);
        return debtAdapter.toFrontend(data);
    },

    async registerPayment({ debtId, paymentForm }) {
        const payload = buildPaymentPayload(paymentForm, true);
        const { data } = await debtsApi.registerPayment(debtId, payload);
        return debtAdapter.toFrontend(data);
    },

    async payInstallment({ installmentId, paymentForm = {} }) {
        const payload = buildPaymentPayload(paymentForm, false);
        const { data } = await debtsApi.payInstallment(installmentId, payload);
        return debtAdapter.toFrontend(data);
    },

    async getDebtHistory(id) {
        const { data } = await debtsApi.getDebtHistory(id);
        return debtHistoryAdapter.toFrontendList(data);
    },
};
