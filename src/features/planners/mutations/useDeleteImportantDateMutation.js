import { useMutation, useQueryClient } from "@tanstack/react-query";
import { plannerService } from "../services/plannerService";
import { plannersKeys } from "../queries/plannersKeys";
import { alerts } from "@/shared/utils/alerts";

export const useDeleteImportantDateMutation = (userId) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id) => plannerService.deleteImportantDate(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: plannersKeys.importantDates(userId) });
            alerts.success("Fecha importante eliminada.");
        },
        onError: (err) => {
            alerts.error(err?.response?.data?.message || "No se pudo eliminar la fecha importante.");
        },
    });
};
