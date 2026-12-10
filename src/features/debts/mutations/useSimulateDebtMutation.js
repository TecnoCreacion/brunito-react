import { useMutation } from "@tanstack/react-query";
import { debtService } from "../services/debtService";

export const useSimulateDebtMutation = () => {
    return useMutation({
        mutationFn: (formData) => debtService.simulateDebt(formData),
    });
};
