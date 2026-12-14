import { useMutation, useQueryClient } from "@tanstack/react-query";
import { incomeService } from "../services/incomeService";
import { incomesKeys } from "../queries/incomesKeys";

export const useCreateIncomeMutation = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload) => incomeService.createIncome(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: incomesKeys.all });
        },
    });
};
