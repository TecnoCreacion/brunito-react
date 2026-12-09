import { useQuery } from "@tanstack/react-query";
import { payrollsKeys } from "./payrollsKeys";
import { payrollService } from "../services/payrollService";

export const usePayrollPeriodsQuery = (companyId) =>
    useQuery({
        queryKey: payrollsKeys.byCompany(companyId),
        queryFn: () => payrollService.getPeriods(companyId),
        enabled: Boolean(companyId),
    });
