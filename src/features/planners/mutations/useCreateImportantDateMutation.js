import { useMutation, useQueryClient } from "@tanstack/react-query";
import { plannerService } from "../services/plannerService";
import { plannersKeys } from "../queries/plannersKeys";
import { alerts } from "@/shared/utils/alerts";

export const useCreateImportantDateMutation = (userId) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (formData) => plannerService.createImportantDate(formData),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: plannersKeys.importantDates(userId) });
            alerts.success("Fecha importante registrada correctamente.");
        },
        onError: (err) => {
            alerts.error(err?.response?.data?.message || "No se pudo guardar la fecha importante.");
        },
    });
};
