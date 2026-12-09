import { useQuery } from "@tanstack/react-query";
import { notebooksKeys } from "./notebooksKeys";
import { notebooksService } from "../services/notebooksService";

export const useNotebookDetailQuery = (id, { enabled = true } = {}) => {
    return useQuery({
        queryKey: notebooksKeys.detail(id),
        queryFn: () => notebooksService.getNotebookById(id),
        enabled: Boolean(id && enabled),
    });
};
