import { createInstallmentModel } from "../models/installmentModel";
import { DEBT_DIRECTIONS } from "../constants/debtConstants";

export const installmentAdapter = {
    toFrontend: (raw) => {
        if (!raw) return null;

        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;

        return createInstallmentModel({
            id: entity.id ?? null,
            debtId: entity.debt_id ?? null,
            userId: entity.user_id ?? null,
            companyId: entity.company_id ?? null,
            expenseId: entity.expense_id ?? null,
            incomeId: entity.income_id ?? null,
            installmentNumber: entity.installment_number ?? entity.number ?? 1,
            dueDate: entity.due_date ?? entity.date_due ?? "",
            paidAt: entity.paid_at ?? null,
            paidDate: entity.paid_date ?? entity.date_paid ?? null,
            principalAmount: entity.principal_amount ?? 0,
            interestAmount: entity.interest_amount ?? 0,
            feeAmount: entity.fee_amount ?? 0,
            totalAmount: entity.total_amount ?? entity.amount ?? 0,
            paidAmount: entity.paid_amount ?? 0,
            status: entity.status ?? "pending",
            paymentMethod: entity.payment_method ?? "",
            paymentReference: entity.payment_reference ?? "",
            receiptPath: entity.receipt_path ?? null,
            receiptName: entity.receipt_name ?? null,
            receiptUrl: entity.receipt_url ?? null,
            notes: entity.notes ?? "",
            debt: entity.debt
                ? {
                      id: entity.debt.id,
                      direction: entity.debt.direction ?? DEBT_DIRECTIONS.PAYABLE,
                      title: entity.debt.title || entity.debt.creditor_name || `Compromiso #${entity.debt.id}`,
                      creditorName: entity.debt.creditor_name || "",
                      currency: entity.debt.currency || "CLP",
                  }
                : null,
        });
    },

    toFrontendList: (rawList) => {
        const items = Array.isArray(rawList) ? rawList : (rawList?.data ?? []);
        return items.map((item) => installmentAdapter.toFrontend(item)).filter(Boolean);
    },
};
