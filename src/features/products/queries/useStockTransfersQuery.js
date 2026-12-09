import { useQuery } from "@tanstack/react-query";
import { productsKeys } from "./productsKeys";
import { productService } from "../services/productService";

export const useStockTransfersQuery = ({ companyId, branchId = null, status = "" } = {}) => {
    const params = {
        company_id: companyId,
        ...(branchId ? { branch_id: branchId } : {}),
        ...(status ? { status } : {}),
    };

    return useQuery({
        queryKey: productsKeys.transfersList(params),
        queryFn: () => productService.getTransfers(params),
        enabled: Boolean(companyId),
    });
};
