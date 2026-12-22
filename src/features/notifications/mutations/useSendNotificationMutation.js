import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notificationsApi } from "../api/notificationsApi";
import { notificationKeys } from "../queries/notificationKeys";
import { alerts } from "@/shared/utils/alerts";

export const useSendNotificationMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload) => {
            const { data } = await notificationsApi.sendNotification(payload);
            return data;
        },
        onSuccess: (response) => {
            queryClient.invalidateQueries({ queryKey: notificationKeys.all });
            alerts.success(response?.message || "Notificación enviada correctamente.");
        },
        onError: (error) => {
            alerts.error(error?.response?.data?.message || "No se pudo enviar la notificación.");
        },
    });
};
