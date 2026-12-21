import { useEffect, useMemo, useState } from "react";
import { Button } from "@/shared/components/Button";
import { useMediaQuery } from "@/shared/hooks/useMediaQuery";
import { IconX, IconArrowLeft, IconArrowRight, IconCheck } from "@tabler/icons-react";
import { usePageTutorial } from "../hooks/usePageTutorial";

export const TutorialOverlay = () => {
    const isMobile = useMediaQuery("(max-width: 767px)");
    const { isOpen, isSaving, activeTour, steps: rawSteps, stepIndex, isFirstStep, isLastStep, nextStep, prevStep, skipTour } = usePageTutorial();

    const [rect, setRect] = useState(null);

    // En móvil omitimos los pasos marcados con hideOnMobile
    const steps = useMemo(() => {
        if (!isMobile) return rawSteps;
        return rawSteps.filter((step) => !step.hideOnMobile);
    }, [rawSteps, isMobile]);

    // Protegemos el índice si el usuario redimensiona de escritorio a móvil
    const safeIndex = Math.min(stepIndex, Math.max(0, steps.length - 1));
    const currentStep = steps[safeIndex] ?? null;
    const effectiveIsLast = safeIndex === steps.length - 1;

    useEffect(() => {
        if (!isOpen || !currentStep?.target || isMobile) {
            setRect(null);
            return;
        }

        const updatePosition = () => {
            const el = document.querySelector(currentStep.target);
            if (!el) {
                setRect(null);
                return;
            }
            el.scrollIntoView({ behavior: "smooth", block: "center" });
            const bounds = el.getBoundingClientRect();
            setRect({
                top: bounds.top - 6,
                left: bounds.left - 6,
                width: bounds.width + 12,
                height: bounds.height + 12,
            });
        };

        const timer = setTimeout(updatePosition, 120);
        window.addEventListener("resize", updatePosition);
        window.addEventListener("scroll", updatePosition, true);

        return () => {
            clearTimeout(timer);
            window.removeEventListener("resize", updatePosition);
            window.removeEventListener("scroll", updatePosition, true);
        };
    }, [isOpen, currentStep, isMobile]);

    if (!isOpen || !currentStep) return null;

    const description = isMobile ? currentStep.mobileDescription || currentStep.description : currentStep.description;

    const getTooltipStyle = () => {
        // En móvil: tarjeta limpia anclada abajo (siempre 100% legible)
        if (isMobile) {
            return {
                position: "fixed",
                bottom: "16px",
                left: "16px",
                right: "16px",
                zIndex: 2060,
            };
        }

        // Escritorio sin target: centrado
        if (!rect) {
            return {
                position: "fixed",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "min(92vw, 420px)",
                zIndex: 2060,
            };
        }

        const tooltipWidth = Math.min(window.innerWidth - 32, 360);
        const spaceBelow = window.innerHeight - (rect.top + rect.height);
        const placeBelow = currentStep.placement !== "top" && spaceBelow > 210;

        const left = Math.max(16, Math.min(rect.left, window.innerWidth - tooltipWidth - 16));
        const top = placeBelow ? rect.top + rect.height + 14 : Math.max(16, rect.top - 190);

        return {
            position: "fixed",
            top: `${top}px`,
            left: `${left}px`,
            width: `${tooltipWidth}px`,
            zIndex: 2060,
        };
    };

    return (
        <div role="dialog" aria-modal="true" aria-label={activeTour?.title || "Tutorial guiado"}>
            {/* Fondo oscuro con opacidad o recorte spotlight */}
            {rect && !isMobile ? (
                <div
                    style={{
                        position: "fixed",
                        top: `${rect.top}px`,
                        left: `${rect.left}px`,
                        width: `${rect.width}px`,
                        height: `${rect.height}px`,
                        borderRadius: "8px",
                        boxShadow: "0 0 0 9999px rgba(15, 23, 42, 0.68)",
                        border: "2px solid var(--tblr-primary, #066fd1)",
                        transition: "all 0.25s ease",
                        zIndex: 2050,
                        pointerEvents: "none",
                    }}
                />
            ) : (
                <div
                    style={{
                        position: "fixed",
                        inset: 0,
                        backgroundColor: "rgba(15, 23, 42, 0.68)",
                        zIndex: 2050,
                    }}
                />
            )}

            {/* Tarjeta explicativa */}
            <div className="card shadow-lg border-0" style={getTooltipStyle()}>
                <div className="card-header py-2 px-3 d-flex align-items-center justify-content-between">
                    <span className="badge bg-primary-lt text-primary fw-semibold">
                        Paso {safeIndex + 1} de {steps.length}
                    </span>
                    <button type="button" className="btn-close" aria-label="Saltar tutorial" onClick={skipTour} disabled={isSaving} />
                </div>

                <div className="card-body p-3">
                    <h4 className="card-title mb-2">{currentStep.title}</h4>
                    <p className="text-muted small mb-0">{description}</p>
                </div>

                <div className="card-footer py-2 px-3 d-flex align-items-center justify-content-between gap-2 bg-light-lt">
                    <button type="button" className="btn btn-sm btn-link text-muted px-0 text-decoration-none d-inline-flex align-items-center gap-1" onClick={skipTour} disabled={isSaving}>
                        <IconX size={14} />
                        <span>Saltar</span>
                    </button>

                    <div className="d-flex align-items-center gap-2">
                        {!isFirstStep && (
                            <Button type="button" variant="outline-secondary" className="btn-sm d-inline-flex align-items-center gap-1" onClick={prevStep} disabled={isSaving}>
                                <IconArrowLeft size={14} />
                                <span>Anterior</span>
                            </Button>
                        )}

                        <Button type="button" variant="primary" className="btn-sm d-inline-flex align-items-center gap-1" onClick={effectiveIsLast ? skipTour : nextStep} loading={isSaving && effectiveIsLast}>
                            <span>{effectiveIsLast ? "Entendido" : "Siguiente"}</span>
                            {effectiveIsLast ? <IconCheck size={14} /> : <IconArrowRight size={14} />}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};
