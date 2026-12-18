export const createInstallmentModel = (data = {}) => {
    const totalAmount = Number(data.totalAmount ?? data.amount ?? 0);
    const paidAmount = Number(data.paidAmount ?? 0);

    return {
        id: data.id ?? null,
        debtId: data.debtId ?? null,
        userId: data.userId ?? null,
        companyId: data.companyId ?? null,
        expenseId: data.expenseId ?? null,
        incomeId: data.incomeId ?? null,
        installmentNumber: Number(data.installmentNumber ?? data.number ?? 1),
        dueDate: data.dueDate ?? data.dateDue ?? "",
        paidAt: data.paidAt ?? null,
        paidDate: data.paidDate ?? data.datePaid ?? null,
        principalAmount: Number(data.principalAmount ?? 0),
        interestAmount: Number(data.interestAmount ?? 0),
        feeAmount: Number(data.feeAmount ?? 0),
        totalAmount,
        paidAmount,
        remainingAmount: Math.max(0, Number((totalAmount - paidAmount).toFixed(2))),
        status: data.status ?? "pending",
        paymentMethod: data.paymentMethod ?? "",
        paymentReference: data.paymentReference ?? "",
        receiptPath: data.receiptPath ?? null,
        receiptName: data.receiptName ?? null,
        receiptUrl: data.receiptUrl ?? null,
        notes: data.notes ?? "",
        debt: data.debt ?? null,
    };
};
