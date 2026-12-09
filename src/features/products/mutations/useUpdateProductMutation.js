import { useMutation, useQueryClient } from "@tanstack/react-query";
import { productService } from "../services/productService";
import { productsKeys } from "../queries/productsKeys";

export const useUpdateProductMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload) => productService.updateProduct(payload),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: productsKeys.lists() });
            if (variables?.id) {
                queryClient.invalidateQueries({ queryKey: productsKeys.detail(variables.id) });
            }
        },
    });
};
