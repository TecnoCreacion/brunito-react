import { createMonthlySummaryModel } from "../models/monthlySummaryModel";
import { expenseAdapter } from "./expenseAdapter";
import { incomeAdapter } from "@/features/incomes/adapters/incomeAdapter"; // o recibir items ya adaptados

export const monthlySummaryAdapter = {
    toFrontend(raw = {}) {
        return createMonthlySummaryModel({
            grandTotal: raw.grand_total,
            netTotal: raw.net_total,
            taxesTotal: raw.taxes_total,
            fixedTotal: raw.fixed_total,
            currentTotal: raw.current_total,
            pendingReimbursements: raw.pending_reimbursements,
            count: raw.count,
            fixedItems: expenseAdapter.toFrontendList(raw.fixed_items),
            byCategory: Array.isArray(raw.by_category)
                ? raw.by_category.map((item) => ({
                      categoryId: item.category_id,
                      name: item.category?.name || "Sin categoría",
                      total: Number(item.total ?? 0),
                      count: Number(item.count ?? 0),
                  }))
                : [],
            incomes: {
                netTotal: raw.incomes?.net_total,
                taxesTotal: raw.incomes?.taxes_total,
                grandTotal: raw.incomes?.grand_total,
                recurringTotal: raw.incomes?.recurring_total,
                variableTotal: raw.incomes?.variable_total,
                count: raw.incomes?.count,
                recurringItems: incomeAdapter.toFrontendList(raw.incomes?.recurring_items),
            },
            performance: {
                totalIncome: raw.performance?.total_income,
                totalExpense: raw.performance?.total_expense,
                netBalance: raw.performance?.net_balance,
                marginRate: raw.performance?.margin_rate,
                isPositive: raw.performance?.is_positive,
            },
        });
    },
};
