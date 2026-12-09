import { payrollsApi } from "../api/payrollsApi";
import { payrollAdapter } from "../adapters/payrollAdapter";

export const payrollService = {
    async getParameters(year, month) {
        const { data } = await payrollsApi.getParameters({ year, month });
        return data?.data ?? null;
    },

    async getPeriods(companyId) {
        const { data } = await payrollsApi.getPeriods(companyId);
        return payrollAdapter.periodListToFrontend(data);
    },

    async getPeriodById(companyId, periodId) {
        const { data } = await payrollsApi.getPeriodById(companyId, periodId);
        return payrollAdapter.periodToFrontend(data);
    },

    async generatePeriod(companyId, formData) {
        const payload = {
            year: Number(formData.year),
            month: Number(formData.month),
            uf_value: Number(formData.ufValue),
            utm_value: Number(formData.utmValue),
            minimum_wage: Number(formData.minimumWage),
            notes: formData.notes || null,
        };
        const { data } = await payrollsApi.generatePeriod(companyId, payload);
        return payrollAdapter.periodToFrontend(data);
    },

    async updateSlip(companyId, periodId, slipId, formData) {
        const payload = {
            worked_days: Number(formData.workedDays),
            absent_days: Number(formData.absentDays ?? 0),
            overtime_hours_50: Number(formData.overtimeHours50 ?? 0),
            taxable_bonuses: Number(formData.taxableBonuses ?? 0),
            other_non_taxable: Number(formData.otherNonTaxable ?? 0),
            salary_advances: Number(formData.salaryAdvances ?? 0),
            other_deductions: Number(formData.otherDeductions ?? 0),
        };
        const { data } = await payrollsApi.updateSlip(companyId, periodId, slipId, payload);
        return payrollAdapter.slipToFrontend(data?.data ?? data);
    },

    async approvePeriod(companyId, periodId) {
        const { data } = await payrollsApi.approvePeriod(companyId, periodId);
        return payrollAdapter.periodToFrontend(data);
    },

    async payPeriod(companyId, periodId, paymentData = {}) {
        const { data } = await payrollsApi.payPeriod(companyId, periodId, paymentData);
        return payrollAdapter.periodToFrontend(data);
    },
};
