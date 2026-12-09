import { createPayrollPeriodModel, createPayrollSlipModel } from "../models/payrollModel";

export const payrollAdapter = {
    slipToFrontend: (raw) => {
        if (!raw) return null;
        return createPayrollSlipModel({
            id: raw.id,
            payrollPeriodId: raw.payroll_period_id,
            employeeId: raw.employee_id,
            employee: raw.employee ?? null,
            branch: raw.branch ?? null,
            workedDays: raw.worked_days,
            absentDays: raw.absent_days,
            overtimeHours50: raw.overtime_hours_50,
            baseSalaryAmount: raw.base_salary_amount,
            gratificationAmount: raw.gratification_amount,
            overtimeAmount: raw.overtime_amount,
            taxableBonuses: raw.taxable_bonuses,
            totalTaxable: raw.total_taxable,
            transportationAmount: raw.transportation_amount,
            mealAmount: raw.meal_amount,
            familyAllowanceAmount: raw.family_allowance_amount,
            otherNonTaxable: raw.other_non_taxable,
            totalNonTaxable: raw.total_non_taxable,
            totalEarnings: raw.total_earnings,
            afpAmount: raw.afp_amount,
            healthLegalAmount: raw.health_legal_amount,
            healthAdditionalAmount: raw.health_additional_amount,
            afcWorkerAmount: raw.afc_worker_amount,
            incomeTaxAmount: raw.income_tax_amount,
            totalLegalDeductions: raw.total_legal_deductions,
            salaryAdvances: raw.salary_advances,
            otherDeductions: raw.other_deductions,
            netSalary: raw.net_salary,
            sisEmployerAmount: raw.sis_employer_amount,
            afcEmployerAmount: raw.afc_employer_amount,
            mutualEmployerAmount: raw.mutual_employer_amount,
            totalEmployerCost: raw.total_employer_cost,
            paymentStatus: raw.payment_status,
        });
    },

    periodToFrontend: (raw) => {
        if (!raw) return null;
        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;
        return createPayrollPeriodModel({
            id: entity.id,
            companyId: entity.company_id,
            year: entity.year,
            month: entity.month,
            status: entity.status,
            ufValue: entity.uf_value,
            utmValue: entity.utm_value,
            minimumWage: entity.minimum_wage,
            totalTaxable: entity.total_taxable,
            totalNonTaxable: entity.total_non_taxable,
            totalDeductions: entity.total_deductions,
            totalNetSalary: entity.total_net_salary,
            totalEmployerCost: entity.total_employer_cost,
            slipsCount: entity.slips_count ?? (entity.slips ? entity.slips.length : 0),
            notes: entity.notes ?? "",
            slips: Array.isArray(entity.slips) ? entity.slips.map(payrollAdapter.slipToFrontend) : [],
        });
    },

    periodListToFrontend: (rawList) => {
        const items = Array.isArray(rawList) ? rawList : (rawList?.data ?? []);
        return items.map(payrollAdapter.periodToFrontend).filter(Boolean);
    },
};
