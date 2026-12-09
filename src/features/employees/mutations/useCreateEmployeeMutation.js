import { useMutation, useQueryClient } from "@tanstack/react-query";
import { employeeService } from "../services/employeeService";
import { employeesKeys } from "../queries/employeesKeys";

export const useCreateEmployeeMutation = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ companyId, data }) => employeeService.createEmployee(companyId, data),
        onSuccess: (_, { companyId }) => {
            queryClient.invalidateQueries({ queryKey: employeesKeys.lists() });
            queryClient.invalidateQueries({ queryKey: employeesKeys.byCompany(companyId) });
        },
    });
};
