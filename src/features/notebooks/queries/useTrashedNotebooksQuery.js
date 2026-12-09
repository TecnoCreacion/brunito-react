import { useQuery } from "@tanstack/react-query";
import { notebooksKeys } from "./notebooksKeys";
import { notebooksService } from "../services/notebooksService";

export const useTrashedNotebooksQuery = ({ userId, enabled = false } = {}) => {
    const filters = {
        with: "user",
        ...(userId ? { where: { user_id: userId } } : {}),
    };

    return useQuery({
        queryKey: notebooksKeys.trashed(userId),
        queryFn: () => notebooksService.getTrashedNotebooks(filters),
        enabled: Boolean(userId && enabled),
    });
};
