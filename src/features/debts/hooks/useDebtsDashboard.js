import { useMemo, useState } from "react";
import { useCompanies } from "@/features/companies";
import { useDebtsQuery } from "../queries/useDebtsQuery";
import { useDebtsSummaryQuery } from "../queries/useDebtsSummaryQuery";
import { useSimulateDebtMutation } from "../mutations/useSimulateDebtMutation";
import { useCreateDebtMutation } from "../mutations/useCreateDebtMutation";
import { useUpdateDebtMutation } from "../mutations/useUpdateDebtMutation";
import { useDeleteDebtMutation } from "../mutations/useDeleteDebtMutation";
import { useRegisterDebtPaymentMutation } from "../mutations/useRegisterDebtPaymentMutation";
import { usePayInstallmentMutation } from "../mutations/usePayInstallmentMutation";
import { DEBT_PERMISSIONS } from "../constants/debtConstants";

export const useDebtsDashboard = () => {
    const { companies = [], isLoading: isLoadingCompanies } = useCompanies();
    const [selectedCompanyId, setSelectedCompanyId] = useState(null);
    const [directionFilter, setDirectionFilter] = useState(""); // "" (Todas) | "payable" | "receivable"
    const [statusFilter, setStatusFilter] = useState("");

    const selectedCompany = useMemo(() => companies.find((c) => Number(c.id) === Number(selectedCompanyId)) ?? null, [companies, selectedCompanyId]);

    const permissions = useMemo(() => {
        if (!selectedCompany) {
            return {
                canView: true,
                canCreate: true,
                canUpdate: true,
                canDelete: true,
            };
        }

        const list = Array.isArray(selectedCompany.myPermissions) ? selectedCompany.myPermissions : [];
        const has = (perm) => list.includes(perm);

        return {
            canView: has(DEBT_PERMISSIONS.VIEW),
            canCreate: has(DEBT_PERMISSIONS.CREATE),
            canUpdate: has(DEBT_PERMISSIONS.UPDATE),
            canDelete: has(DEBT_PERMISSIONS.DELETE),
        };
    }, [selectedCompany]);

    const {
        data: debts = [],
        isLoading: isLoadingDebts,
        isError: isErrorDebts,
    } = useDebtsQuery({
        companyId: selectedCompanyId,
        status: statusFilter,
        direction: directionFilter,
    });

    const { data: summary, isLoading: isLoadingSummary } = useDebtsSummaryQuery({
        companyId: selectedCompanyId,
    });

    const { mutateAsync: simulateDebt, isPending: isSimulating } = useSimulateDebtMutation();
    const { mutateAsync: createDebt, isPending: isCreating } = useCreateDebtMutation();
    const { mutateAsync: updateDebt, isPending: isUpdating } = useUpdateDebtMutation();
    const { mutateAsync: deleteDebt, isPending: isDeleting } = useDeleteDebtMutation();
    const { mutateAsync: registerPayment, isPending: isPayingDebt } = useRegisterDebtPaymentMutation();
    const { mutateAsync: payInstallment, isPending: isPayingInstallment } = usePayInstallmentMutation();

    return {
        companies,
        hasCompanies: companies.length > 0,
        selectedCompanyId,
        selectedCompany,
        setSelectedCompanyId,
        directionFilter,
        setDirectionFilter,
        statusFilter,
        setStatusFilter,
        permissions,

        debts,
        summary,
        isLoading: isLoadingCompanies || isLoadingDebts || isLoadingSummary,
        isError: isErrorDebts,

        simulateDebt,
        isSimulating,
        createDebt,
        updateDebt,
        deleteDebt,
        registerPayment,
        payInstallment,

        isSaving: isCreating || isUpdating,
        isDeleting,
        isRegisteringPayment: isPayingDebt || isPayingInstallment,
    };
};
