import { useMutation, useQueryClient } from "@tanstack/react-query";
import { productService } from "../services/productService";
import { productsKeys } from "../queries/productsKeys";

export const useCancelTransferMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (transferId) => productService.cancelTransfer(transferId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: productsKeys.lists() });
            queryClient.invalidateQueries({ queryKey: productsKeys.movements() });
            queryClient.invalidateQueries({ queryKey: productsKeys.transfers() });
        },
    });
};
