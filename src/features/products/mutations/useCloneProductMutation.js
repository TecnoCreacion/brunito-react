import { useMutation, useQueryClient } from "@tanstack/react-query";
import { productService } from "../services/productService";
import { productsKeys } from "../queries/productsKeys";

export const useCloneProductMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload) => productService.cloneProduct(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: productsKeys.lists() });
        },
    });
};
