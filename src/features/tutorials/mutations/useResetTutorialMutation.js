import { useMutation, useQueryClient } from "@tanstack/react-query";
import { tutorialsKeys } from "../queries/tutorialsKeys";
import { tutorialService } from "../services/tutorialService";

export const useResetTutorialMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (tourKey) => tutorialService.resetTutorial(tourKey),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: tutorialsKeys.all });
        },
    });
};
