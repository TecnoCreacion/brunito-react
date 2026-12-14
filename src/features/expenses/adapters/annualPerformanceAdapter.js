import { SHORT_MONTH_LABELS } from "../constants/expenseConstants";
import { createAnnualMonthPointModel } from "../models/annualPerformanceModel";

export const annualPerformanceAdapter = {
    toFrontend(raw = []) {
        return SHORT_MONTH_LABELS.map((label, index) => {
            const monthNumber = index + 1;
            const found = Array.isArray(raw) ? raw.find((item) => Number(item.month) === monthNumber) : null;

            return createAnnualMonthPointModel({
                month: monthNumber,
                label,
                personalTotal: found?.personal_total ?? 0,
                companyTotal: found?.company_total ?? 0,
                personalExpense: found?.personal_expense ?? found?.personal_total ?? 0,
                personalIncome: found?.personal_income ?? 0,
                personalNet: found?.personal_net ?? 0,
                companyExpense: found?.company_expense ?? found?.company_total ?? 0,
                companyIncome: found?.company_income ?? 0,
                companyNet: found?.company_net ?? 0,
            });
        });
    },
};
