export const createAnnualMonthPointModel = (data = {}) => ({
    month: Number(data.month ?? 1),
    label: data.label ?? "",
    personalTotal: Number(data.personalTotal ?? 0),
    companyTotal: Number(data.companyTotal ?? 0),
    personalExpense: Number(data.personalExpense ?? 0),
    personalIncome: Number(data.personalIncome ?? 0),
    personalNet: Number(data.personalNet ?? 0),
    companyExpense: Number(data.companyExpense ?? 0),
    companyIncome: Number(data.companyIncome ?? 0),
    companyNet: Number(data.companyNet ?? 0),
});
