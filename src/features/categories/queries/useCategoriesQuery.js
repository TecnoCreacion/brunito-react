import { useQuery } from "@tanstack/react-query";
import { categoriesKeys } from "./categoriesKeys";
import { categoryService } from "../services/categoryService";

export const useCategoriesQuery = (params = {}, options = {}) => {
    return useQuery({
        queryKey: categoriesKeys.list(params),
        queryFn: () => categoryService.getAll(params),
        staleTime: 5 * 60 * 1000, // 5 minutos: los catálogos cambian poco
        ...options,
    });
};
