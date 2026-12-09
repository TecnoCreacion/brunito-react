import { useMutation, useQueryClient } from "@tanstack/react-query";
import { productService } from "../services/productService";
import { productsKeys } from "../queries/productsKeys";

export const useConfirmTransferReceiptMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (transferId) => productService.confirmTransferReceipt(transferId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: productsKeys.lists() });
            queryClient.invalidateQueries({ queryKey: productsKeys.movements() });
            queryClient.invalidateQueries({ queryKey: productsKeys.transfers() });
        },
    });
};
