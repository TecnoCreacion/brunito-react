import { useMutation, useQueryClient } from "@tanstack/react-query";
import { productService } from "../services/productService";
import { productsKeys } from "../queries/productsKeys";

export const useCreateStockMovementMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload) => productService.createMovement(payload),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: productsKeys.lists() });
            queryClient.invalidateQueries({ queryKey: productsKeys.movements() });
            if (variables?.formData?.productId) {
                queryClient.invalidateQueries({ queryKey: productsKeys.detail(variables.formData.productId) });
            }
            // Sincroniza automáticamente los gastos si la compra generó un egreso
            queryClient.invalidateQueries({ queryKey: ["expenses"] });
        },
    });
};
