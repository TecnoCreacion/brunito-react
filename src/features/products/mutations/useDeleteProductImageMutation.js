import { useMutation, useQueryClient } from "@tanstack/react-query";
import { productService } from "../services/productService";
import { productsKeys } from "../queries/productsKeys";

export const useDeleteProductImageMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload) => productService.deleteProductImage(payload),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: productsKeys.lists() });
            if (variables?.productId) {
                queryClient.invalidateQueries({ queryKey: productsKeys.detail(variables.productId) });
            }
        },
    });
};
