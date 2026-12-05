import { useQuery } from "@tanstack/react-query";
import { notificationKeys } from "./notificationKeys";
import { notificationService } from "../services/notificationService";

export const useNotificationsQuery = (userId, limit = 30) => {
    return useQuery({
        queryKey: notificationKeys.list(userId),
        queryFn: () => notificationService.getNotifications(limit),
        enabled: Boolean(userId),
        staleTime: 1000 * 30,
        refetchInterval: 1000 * 60,
        refetchOnWindowFocus: true,
    });
};
