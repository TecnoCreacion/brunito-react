import { useMutation, useQueryClient } from "@tanstack/react-query";
import { employeeService } from "../services/employeeService";
import { employeesKeys } from "../queries/employeesKeys";

export const useUpdateEmployeeMutation = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ companyId, employeeId, data }) => employeeService.updateEmployee(companyId, employeeId, data),
        onSuccess: (_, { companyId, employeeId }) => {
            queryClient.invalidateQueries({ queryKey: employeesKeys.lists() });
            queryClient.invalidateQueries({ queryKey: employeesKeys.detail(companyId, employeeId) });
        },
    });
};
