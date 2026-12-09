import { useQuery } from "@tanstack/react-query";
import { payrollsKeys } from "./payrollsKeys";
import { payrollService } from "../services/payrollService";

export const usePayrollDetailQuery = (companyId, periodId) =>
    useQuery({
        queryKey: payrollsKeys.detail(companyId, periodId),
        queryFn: () => payrollService.getPeriodById(companyId, periodId),
        enabled: Boolean(companyId && periodId),
    });
