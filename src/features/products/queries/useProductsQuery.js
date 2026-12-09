import { useQuery } from "@tanstack/react-query";
import { productsKeys } from "./productsKeys";
import { productService } from "../services/productService";

export const useProductsQuery = ({ companyId, branchId = null, productType = "", search = "" } = {}) => {
    const params = {
        company_id: companyId,
        ...(branchId ? { branch_id: branchId } : {}),
        ...(productType ? { product_type: productType } : {}),
        ...(search ? { search } : {}),
    };

    return useQuery({
        queryKey: productsKeys.list(params),
        queryFn: () => productService.getProducts(params),
        enabled: Boolean(companyId),
    });
};
