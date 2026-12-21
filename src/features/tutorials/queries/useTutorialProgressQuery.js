import { useQuery } from "@tanstack/react-query";
import { tutorialsKeys } from "./tutorialsKeys";
import { tutorialService } from "../services/tutorialService";

export const useTutorialProgressQuery = (userId) => {
    return useQuery({
        queryKey: tutorialsKeys.progress(userId),
        queryFn: () => tutorialService.getProgress(),
        enabled: Boolean(userId),
        staleTime: 1000 * 60 * 10, // 10 min en caché durante la sesión
    });
};
