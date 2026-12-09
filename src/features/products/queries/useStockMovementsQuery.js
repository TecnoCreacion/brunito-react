import { useQuery } from "@tanstack/react-query";
import { productsKeys } from "./productsKeys";
import { productService } from "../services/productService";

export const useStockMovementsQuery = ({ companyId, branchId = null, productId = null, movementType = "" } = {}) => {
    const params = {
        company_id: companyId,
        ...(branchId ? { branch_id: branchId } : {}),
        ...(productId ? { product_id: productId } : {}),
        ...(movementType ? { movement_type: movementType } : {}),
    };

    return useQuery({
        queryKey: productsKeys.movementsList(params),
        queryFn: () => productService.getMovements(params),
        enabled: Boolean(companyId),
    });
};
