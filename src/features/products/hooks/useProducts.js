import { useMemo } from "react";
import { useProductsQuery } from "../queries/useProductsQuery";
import { useCreateProductMutation } from "../mutations/useCreateProductMutation";
import { useUpdateProductMutation } from "../mutations/useUpdateProductMutation";
import { useDeleteProductMutation } from "../mutations/useDeleteProductMutation";
import { useCloneProductMutation } from "../mutations/useCloneProductMutation";
import { useSetCoverImageMutation } from "../mutations/useSetCoverImageMutation";
import { useDeleteProductImageMutation } from "../mutations/useDeleteProductImageMutation";
import { PRODUCT_PERMISSIONS } from "../constants/productConstants";

export const useProducts = ({ company = null, branchId = null, productType = "", search = "" } = {}) => {
    const companyId = company?.id ?? null;

    const {
        data: products = [],
        isLoading,
        isError,
        refetch,
    } = useProductsQuery({
        companyId,
        branchId,
        productType,
        search,
    });

    const { mutateAsync: createProduct, isPending: isCreating } = useCreateProductMutation();
    const { mutateAsync: updateProduct, isPending: isUpdating } = useUpdateProductMutation();
    const { mutateAsync: deleteProduct, isPending: isDeleting } = useDeleteProductMutation();
    const { mutateAsync: cloneProduct, isPending: isCloning } = useCloneProductMutation();
    const { mutateAsync: setCoverImage, isPending: isSettingCover } = useSetCoverImageMutation();
    const { mutateAsync: deleteProductImage, isPending: isDeletingImage } = useDeleteProductImageMutation();

    const permissions = useMemo(() => {
        const list = Array.isArray(company?.myPermissions) ? company.myPermissions : [];
        const has = (key) => list.includes(key);

        return {
            canView: has(PRODUCT_PERMISSIONS.VIEW),
            canCreate: has(PRODUCT_PERMISSIONS.CREATE),
            canUpdate: has(PRODUCT_PERMISSIONS.UPDATE),
            canDelete: has(PRODUCT_PERMISSIONS.DELETE),
            canManageStock: has(PRODUCT_PERMISSIONS.STOCK_MANAGE),
            canTransferStock: has(PRODUCT_PERMISSIONS.STOCK_TRANSFER),
        };
    }, [company]);

    return {
        products,
        isLoading,
        isError,
        refetch,
        permissions,

        createProduct,
        updateProduct,
        deleteProduct,
        cloneProduct,
        setCoverImage,
        deleteProductImage,

        isSaving: isCreating || isUpdating,
        isDeleting,
        isCloning,
        isUpdatingImages: isSettingCover || isDeletingImage,
    };
};
