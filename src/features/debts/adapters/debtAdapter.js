import { createDebtModel } from "../models/debtModel";
import { DEBT_DIRECTIONS } from "../constants/debtConstants";
import { installmentAdapter } from "./installmentAdapter";

export const debtAdapter = {
    toFrontend: (raw) => {
        if (!raw) return null;

        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;

        return createDebtModel({
            id: entity.id ?? null,
            userId: entity.user_id ?? null,
            companyId: entity.company_id ?? null,
            storeId: entity.store_id ?? null,
            direction: entity.direction ?? DEBT_DIRECTIONS.PAYABLE,
            title: entity.title ?? "",
            creditorName: entity.creditor_name ?? "",
            creditorType: entity.creditor_type ?? "other",
            paymentMode: entity.payment_mode ?? "installments",
            amount: entity.amount ?? 0,
            interestRate: entity.interest_rate !== undefined ? entity.interest_rate : null,
            bankFees: entity.bank_fees ?? 0,
            taxes: entity.taxes ?? 0,
            total: entity.total ?? entity.amount ?? 0,
            paidAmount: entity.paid_amount ?? 0,
            remainingAmount: entity.remaining_amount,
            progressPercentage: entity.progress_percentage,
            currency: entity.currency ?? "CLP",
            installmentMonthly: entity.installment_monthly,
            installmentFixed: entity.installment_fixed,
            installmentNumber: entity.installment_number,
            installmentAmount: entity.installment_amount,
            calculationSource: entity.calculation_source ?? "formula",
            payday: entity.payday ?? null,
            requestDate: entity.request_date ?? "",
            dateFirst: entity.date_first ?? "",
            dateDue: entity.date_due ?? "",
            datePaid: entity.date_paid ?? null,
            status: entity.status ?? "pending",
            paymentMethod: entity.payment_method ?? "",
            description: entity.description ?? "",
            company: entity.company ? { id: entity.company.id, name: entity.company.name } : null,
            store: entity.store ? { id: entity.store.id, name: entity.store.name } : null,
            installments: Array.isArray(entity.installments) ? installmentAdapter.toFrontendList(entity.installments) : [],
            expenses: Array.isArray(entity.expenses) ? entity.expenses : [],
            incomes: Array.isArray(entity.incomes) ? entity.incomes : [],
            createdAt: entity.created_at ?? null,
        });
    },

    toFrontendList: (rawList) => {
        const items = Array.isArray(rawList) ? rawList : (rawList?.data ?? []);
        return items.map((item) => debtAdapter.toFrontend(item)).filter(Boolean);
    },

    toBackend: (formData) => ({
        company_id: formData.companyId ? Number(formData.companyId) : null,
        store_id: formData.storeId ? Number(formData.storeId) : null,
        direction: formData.direction || DEBT_DIRECTIONS.PAYABLE,
        title: String(formData.title ?? "").trim(),
        creditor_name: String(formData.creditorName ?? "").trim(),
        creditor_type: formData.creditorType || "other",
        payment_mode: formData.paymentMode || "installments",
        amount: parseFloat(formData.amount) || 0,
        taxes: parseFloat(formData.taxes) || 0,
        ...(formData.total !== "" && formData.total !== null && formData.total !== undefined ? { total: parseFloat(formData.total) } : {}),
        interest_rate: formData.interestRate !== "" && formData.interestRate !== null ? parseFloat(formData.interestRate) : null,
        bank_fees: parseFloat(formData.bankFees) || 0,
        installment_fixed: Boolean(formData.installmentFixed ?? true),
        installment_number: formData.paymentMode === "installments" ? Math.max(1, parseInt(formData.installmentNumber, 10) || 1) : null,
        installment_amount: formData.paymentMode === "installments" && formData.installmentAmount !== "" && formData.installmentAmount !== null ? parseFloat(formData.installmentAmount) : null,
        request_date: formData.requestDate || null,
        date_first: formData.dateFirst || null,
        payment_method: formData.paymentMethod || null,
        description: formData.description ? String(formData.description).trim() : null,
    }),

    toSimulationBackend: (formData) => ({
        company_id: formData.companyId ? Number(formData.companyId) : null,
        store_id: formData.storeId ? Number(formData.storeId) : null,
        creditor_name: String(formData.creditorName ?? "").trim() || null,
        payment_mode: formData.paymentMode || "installments",
        amount: parseFloat(formData.amount) || 0,
        taxes: parseFloat(formData.taxes) || 0,
        interest_rate: formData.interestRate !== "" && formData.interestRate !== null ? parseFloat(formData.interestRate) : null,
        bank_fees: parseFloat(formData.bankFees) || 0,
        installment_number: formData.paymentMode === "installments" ? Math.max(1, parseInt(formData.installmentNumber, 10) || 1) : null,
        installment_amount: formData.paymentMode === "installments" && formData.installmentAmount !== "" && formData.installmentAmount !== null ? parseFloat(formData.installmentAmount) : null,
    }),

    toSummaryFrontend: (raw = {}) => {
        const data = raw?.data ?? raw;
        return {
            payableTotal: Number(data.payable_total ?? 0),
            payablePaid: Number(data.payable_paid ?? 0),
            payableRemaining: Number(data.payable_remaining ?? 0),
            payableActiveCount: Number(data.payable_active_count ?? 0),

            receivableTotal: Number(data.receivable_total ?? 0),
            receivablePaid: Number(data.receivable_paid ?? 0),
            receivableRemaining: Number(data.receivable_remaining ?? 0),
            receivableActiveCount: Number(data.receivable_active_count ?? 0),

            netPosition: Number(data.net_position ?? 0),

            totalPrincipal: Number(data.total_principal ?? 0),
            totalDebt: Number(data.total_debt ?? 0),
            totalPaid: Number(data.total_paid ?? 0),
            totalRemaining: Number(data.total_remaining ?? 0),
            totalCount: Number(data.total_count ?? 0),
            activeCount: Number(data.active_count ?? 0),
            upcomingInstallments: installmentAdapter.toFrontendList(data.upcoming_installments ?? []),
        };
    },
};
