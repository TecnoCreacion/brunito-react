import { useMutation, useQueryClient } from "@tanstack/react-query";
import { categoryService } from "../services/categoryService";
import { categoriesKeys } from "../queries/categoriesKeys";

export const useCreateCategoryMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (formData) => categoryService.create(formData),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: categoriesKeys.all });
        },
    });
};
