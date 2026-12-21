import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { TUTORIAL_REGISTRY } from "../constants/tutorialRegistry";
import { useTutorialProgressQuery } from "../queries/useTutorialProgressQuery";
import { useCompleteTutorialMutation } from "../mutations/useCompleteTutorialMutation";
import { useResetTutorialMutation } from "../mutations/useResetTutorialMutation";

export const usePageTutorial = () => {
    const { user } = useAuth();
    const { pathname } = useLocation();
    const { data: progressList = [], isLoading } = useTutorialProgressQuery(user?.id);
    const { mutateAsync: completeTutorial, isPending: isSaving } = useCompleteTutorialMutation();
    const { mutateAsync: resetTutorial } = useResetTutorialMutation();

    const [stepIndex, setStepIndex] = useState(0);
    const [dismissedKey, setDismissedKey] = useState(null);

    const activeTour = useMemo(() => {
        return TUTORIAL_REGISTRY[pathname] ?? null;
    }, [pathname]);

    const hasSeenCurrentVersion = useMemo(() => {
        if (!activeTour) return true;
        return progressList.some((item) => item.tourKey === activeTour.tourKey && item.tourVersion >= activeTour.version);
    }, [activeTour, progressList]);

    useEffect(() => {
        setStepIndex(0);
    }, [pathname]);

    const isOpen = Boolean(user) && !isLoading && Boolean(activeTour) && !hasSeenCurrentVersion && dismissedKey !== `${activeTour.tourKey}-v${activeTour.version}`;

    const steps = activeTour?.steps ?? [];
    const currentStep = steps[stepIndex] ?? null;

    const finishTour = async (status = "completed") => {
        if (!activeTour) return;
        const localKey = `${activeTour.tourKey}-v${activeTour.version}`;
        setDismissedKey(localKey);

        try {
            await completeTutorial({
                tourKey: activeTour.tourKey,
                tourVersion: activeTour.version,
                status,
            });
        } catch (error) {
            console.error("Error guardando progreso del tutorial:", error);
        }
    };

    const nextStep = () => {
        if (stepIndex < steps.length - 1) {
            setStepIndex((prev) => prev + 1);
        } else {
            finishTour("completed");
        }
    };

    const prevStep = () => {
        if (stepIndex > 0) {
            setStepIndex((prev) => prev - 1);
        }
    };

    const replayCurrentTour = async () => {
        if (!activeTour) return;
        setDismissedKey(null);
        setStepIndex(0);
        await resetTutorial(activeTour.tourKey);
    };

    return {
        isOpen,
        isSaving,
        activeTour,
        steps,
        stepIndex,
        currentStep,
        isFirstStep: stepIndex === 0,
        isLastStep: stepIndex === steps.length - 1,
        nextStep,
        prevStep,
        skipTour: () => finishTour("skipped"),
        replayCurrentTour,
    };
};
