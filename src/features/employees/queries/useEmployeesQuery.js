import { useQuery } from "@tanstack/react-query";
import { employeesKeys } from "./employeesKeys";
import { employeeService } from "../services/employeeService";

export const useEmployeesQuery = (companyId, filters = {}) => {
    return useQuery({
        queryKey: employeesKeys.byCompany(companyId, filters),
        queryFn: () => employeeService.getEmployeesByCompany(companyId, filters),
        enabled: Boolean(companyId),
    });
};
