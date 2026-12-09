import { useQuery } from "@tanstack/react-query";
import { notebooksKeys } from "./notebooksKeys";
import { notebooksService } from "../services/notebooksService";

export const useNotebooksQuery = ({ userId, filters = {} } = {}) => {
    const mergedFilters = {
        with: "user,notes",
        ...(userId ? { where: { user_id: userId } } : {}),
        ...filters,
    };

    return useQuery({
        queryKey: notebooksKeys.list({ userId, ...mergedFilters }),
        queryFn: () => notebooksService.getNotebooks(mergedFilters),
        enabled: Boolean(userId),
    });
};
