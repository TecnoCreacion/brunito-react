import { useQuery } from "@tanstack/react-query";
import { productsKeys } from "./productsKeys";
import { productService } from "../services/productService";

export const useProductDetailQuery = (productId) => {
    return useQuery({
        queryKey: productsKeys.detail(productId),
        queryFn: () => productService.getProductById(productId),
        enabled: Boolean(productId),
    });
};
