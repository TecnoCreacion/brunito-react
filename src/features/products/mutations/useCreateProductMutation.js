import { useMutation, useQueryClient } from "@tanstack/react-query";
import { productService } from "../services/productService";
import { productsKeys } from "../queries/productsKeys";

export const useCreateProductMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload) => productService.createProduct(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: productsKeys.lists() });
            queryClient.invalidateQueries({ queryKey: productsKeys.movements() });
        },
    });
};
