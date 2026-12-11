import { useMutation, useQueryClient } from "@tanstack/react-query";
import { plannerService } from "../services/plannerService";
import { plannersKeys } from "../queries/plannersKeys";
import { alerts } from "@/shared/utils/alerts";

export const useUpdateImportantDateMutation = (userId) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }) => plannerService.updateImportantDate(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: plannersKeys.importantDates(userId) });
            alerts.success("Fecha importante actualizada.");
        },
        onError: (err) => {
            alerts.error(err?.response?.data?.message || "No se pudo actualizar la fecha importante.");
        },
    });
};
