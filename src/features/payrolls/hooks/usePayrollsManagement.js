import { useMemo } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCompanyDetailQuery } from "@/features/companies/queries/useCompanyDetailQuery";
import { expensesKeys } from "@/features/expenses/queries/expensesKeys";
import { payrollsKeys } from "../queries/payrollsKeys";
import { usePayrollPeriodsQuery } from "../queries/usePayrollPeriodsQuery";
import { usePayrollDetailQuery } from "../queries/usePayrollDetailQuery";
import { payrollService } from "../services/payrollService";

export const usePayrollsManagement = (companyId, selectedPeriodId) => {
    const queryClient = useQueryClient();
    const { data: company } = useCompanyDetailQuery(companyId);
    const { data: periods = [], isLoading: isLoadingPeriods } = usePayrollPeriodsQuery(companyId);
    const { data: activePeriod, isLoading: isLoadingDetail } = usePayrollDetailQuery(companyId, selectedPeriodId);

    const permissions = useMemo(() => {
        const list = company?.myPermissions ?? [];
        return {
            canView: list.includes("payrolls.view") || list.includes("payrolls.manage"),
            canManage: list.includes("payrolls.manage"),
            canApprove: list.includes("payrolls.approve"),
        };
    }, [company]);

    const generateMutation = useMutation({
        mutationFn: (formData) => payrollService.generatePeriod(companyId, formData),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: payrollsKeys.byCompany(companyId) });
        },
    });

    const updateSlipMutation = useMutation({
        mutationFn: ({ periodId, slipId, formData }) => payrollService.updateSlip(companyId, periodId, slipId, formData),
        onSuccess: (_, { periodId }) => {
            queryClient.invalidateQueries({ queryKey: payrollsKeys.detail(companyId, periodId) });
            queryClient.invalidateQueries({ queryKey: payrollsKeys.byCompany(companyId) });
        },
    });

    const approveMutation = useMutation({
        mutationFn: (periodId) => payrollService.approvePeriod(companyId, periodId),
        onSuccess: (_, periodId) => {
            queryClient.invalidateQueries({ queryKey: payrollsKeys.detail(companyId, periodId) });
            queryClient.invalidateQueries({ queryKey: payrollsKeys.byCompany(companyId) });
        },
    });

    const payMutation = useMutation({
        mutationFn: ({ periodId, paymentData }) => payrollService.payPeriod(companyId, periodId, paymentData),
        onSuccess: (_, { periodId }) => {
            queryClient.invalidateQueries({ queryKey: payrollsKeys.detail(companyId, periodId) });
            queryClient.invalidateQueries({ queryKey: payrollsKeys.byCompany(companyId) });
            queryClient.invalidateQueries({ queryKey: expensesKeys.all });
        },
    });

    return {
        periods,
        activePeriod,
        permissions,
        isLoadingPeriods,
        isLoadingDetail,
        generatePeriod: generateMutation.mutateAsync,
        isGenerating: generateMutation.isPending,
        updateSlip: updateSlipMutation.mutateAsync,
        isUpdatingSlip: updateSlipMutation.isPending,
        approvePeriod: approveMutation.mutateAsync,
        isApproving: approveMutation.isPending,
        payPeriod: payMutation.mutateAsync,
        isPaying: payMutation.isPending,
    };
};
