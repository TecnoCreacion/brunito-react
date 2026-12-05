import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notificationService } from "../services/notificationService";
import { notificationKeys } from "../queries/notificationKeys";
import { alerts } from "@/shared/utils/alerts";

export const useRespondCompanyInvitationMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload) => notificationService.respondCompanyInvitation(payload),
        onSuccess: (response, variables) => {
            queryClient.invalidateQueries({ queryKey: notificationKeys.all });
            queryClient.invalidateQueries({ queryKey: ["companies"] });

            const defaultMsg = variables.decision === "accept" ? "Invitación aceptada. Ya tienes acceso a la empresa." : "Has rechazado la invitación.";
            alerts.success(response?.message || defaultMsg);
        },
        onError: (error) => {
            const msg = error?.response?.data?.message || "No se pudo procesar la respuesta a la invitación.";
            alerts.error(msg);
        },
    });
};
