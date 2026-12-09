import { useMutation, useQueryClient } from "@tanstack/react-query";
import { productService } from "../services/productService";
import { productsKeys } from "../queries/productsKeys";

export const useCreateStockTransferMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload) => productService.createTransfer(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: productsKeys.lists() });
            queryClient.invalidateQueries({ queryKey: productsKeys.movements() });
            queryClient.invalidateQueries({ queryKey: productsKeys.transfers() });
            queryClient.invalidateQueries({ queryKey: ["expenses"] });
        },
    });
};
