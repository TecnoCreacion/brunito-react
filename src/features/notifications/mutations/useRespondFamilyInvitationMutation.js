import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notificationService } from "../services/notificationService";
import { notificationKeys } from "../queries/notificationKeys";
import { alerts } from "@/shared/utils/alerts";

export const useRespondFamilyInvitationMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload) => notificationService.respondFamilyInvitation(payload),
        onSuccess: (response, variables) => {
            queryClient.invalidateQueries({ queryKey: notificationKeys.all });
            queryClient.invalidateQueries({ queryKey: ["families"] });

            const defaultMsg = variables.decision === "accept" ? "Te has vinculado correctamente al grupo familiar." : "Has rechazado la solicitud familiar.";
            alerts.success(response?.message || defaultMsg);
        },
        onError: (error) => {
            const msg = error?.response?.data?.message || "No se pudo procesar la solicitud familiar.";
            alerts.error(msg);
        },
    });
};
