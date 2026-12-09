import { useMemo } from "react";
import { useStockMovementsQuery } from "../queries/useStockMovementsQuery";
import { useStockTransfersQuery } from "../queries/useStockTransfersQuery";
import { useCreateStockMovementMutation } from "../mutations/useCreateStockMovementMutation";
import { useCreateStockTransferMutation } from "../mutations/useCreateStockTransferMutation";
import { useConfirmTransferReceiptMutation } from "../mutations/useConfirmTransferReceiptMutation";
import { useCancelTransferMutation } from "../mutations/useCancelTransferMutation";

export const useInventoryOperations = ({ companyId = null, branchId = null, productId = null, movementType = "", transferStatus = "" } = {}) => {
    const {
        data: movements = [],
        isLoading: isLoadingMovements,
        isError: isErrorMovements,
    } = useStockMovementsQuery({
        companyId,
        branchId,
        productId,
        movementType,
    });

    const {
        data: transfers = [],
        isLoading: isLoadingTransfers,
        isError: isErrorTransfers,
    } = useStockTransfersQuery({
        companyId,
        branchId,
        status: transferStatus,
    });

    const { mutateAsync: recordMovement, isPending: isRecordingMovement } = useCreateStockMovementMutation();
    const { mutateAsync: createTransfer, isPending: isCreatingTransfer } = useCreateStockTransferMutation();
    const { mutateAsync: confirmTransferReceipt, isPending: isConfirmingReceipt } = useConfirmTransferReceiptMutation();
    const { mutateAsync: cancelTransfer, isPending: isCancelingTransfer } = useCancelTransferMutation();

    const inTransitCount = useMemo(() => transfers.filter((t) => t.status === "in_transit").length, [transfers]);

    return {
        movements,
        isLoadingMovements,
        isErrorMovements,

        transfers,
        isLoadingTransfers,
        isErrorTransfers,
        inTransitCount,

        recordMovement,
        createTransfer,
        confirmTransferReceipt,
        cancelTransfer,

        isRecordingMovement,
        isCreatingTransfer,
        isProcessingTransferAction: isConfirmingReceipt || isCancelingTransfer,
    };
};
