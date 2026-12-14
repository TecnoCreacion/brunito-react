import { useMutation, useQueryClient } from "@tanstack/react-query";
import { incomeService } from "../services/incomeService";
import { incomesKeys } from "../queries/incomesKeys";

export const useDeleteIncomeMutation = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id) => incomeService.deleteIncome(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: incomesKeys.all });
        },
    });
};
