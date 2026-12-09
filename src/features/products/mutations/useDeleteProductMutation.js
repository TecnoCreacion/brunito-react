import { useMutation, useQueryClient } from "@tanstack/react-query";
import { productService } from "../services/productService";
import { productsKeys } from "../queries/productsKeys";

export const useDeleteProductMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id) => productService.deleteProduct(id),
        onSuccess: (_, id) => {
            queryClient.invalidateQueries({ queryKey: productsKeys.lists() });
            queryClient.removeQueries({ queryKey: productsKeys.detail(id) });
        },
    });
};
