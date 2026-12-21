import { useMutation, useQueryClient } from "@tanstack/react-query";
import { tutorialsKeys } from "../queries/tutorialsKeys";
import { tutorialService } from "../services/tutorialService";

export const useCompleteTutorialMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload) => tutorialService.completeTutorial(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: tutorialsKeys.all });
        },
    });
};
