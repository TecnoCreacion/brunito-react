// src/features/employees/mutations/useDeleteEmployeeMutation.js
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { employeeService } from "../services/employeeService";
import { employeesKeys } from "../queries/employeesKeys";

export const useDeleteEmployeeMutation = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ companyId, employeeId }) => employeeService.deleteEmployee(companyId, employeeId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: employeesKeys.lists() });
        },
    });
};
