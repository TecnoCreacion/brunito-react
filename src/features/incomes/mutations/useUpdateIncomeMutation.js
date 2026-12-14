import { useMutation, useQueryClient } from "@tanstack/react-query";
import { incomeService } from "../services/incomeService";
import { incomesKeys } from "../queries/incomesKeys";

export const useUpdateIncomeMutation = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, data }) => incomeService.updateIncome(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: incomesKeys.all });
        },
    });
};
