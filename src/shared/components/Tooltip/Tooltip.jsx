import { useState } from "react";
import { useFloating, autoUpdate, offset, flip, shift, useHover, useFocus, useDismiss, useRole, useInteractions, FloatingPortal } from "@floating-ui/react";

const TOOLTIP_SIZES = {
    sm: { fontSize: "0.72rem", padding: "0.15rem 0.45rem", maxWidth: "180px" },
    md: { fontSize: "0.80rem", padding: "0.25rem 0.55rem", maxWidth: "250px" },
    lg: { fontSize: "0.88rem", padding: "0.4rem 0.75rem", maxWidth: "340px" },
};

export const Tooltip = ({ children, content, placement, position = "top", size = "md", fullWidth = false, className = "" }) => {
    const [isOpen, setIsOpen] = useState(false);

    // Si no hay contenido, renderizamos directamente los hijos sin montar Floating UI
    if (!content) return children;

    const resolvedPlacement = placement ?? position;
    const sizeStyles = TOOLTIP_SIZES[size] ?? TOOLTIP_SIZES.md;

    const { refs, floatingStyles, context } = useFloating({
        open: isOpen,
        onOpenChange: setIsOpen,
        placement: resolvedPlacement,
        whileElementsMounted: autoUpdate,
        middleware: [offset(8), flip({ fallbackAxisSideDirection: "start" }), shift({ padding: 6 })],
    });

    const { setReference, setFloating } = refs;

    const hover = useHover(context, { move: false, delay: { open: 150, close: 50 } });
    const focus = useFocus(context);
    const dismiss = useDismiss(context, { outsidePressEvent: "pointerdown" });
    const role = useRole(context, { role: "tooltip" });

    const { getReferenceProps, getFloatingProps } = useInteractions([hover, focus, dismiss, role]);

    const wrapperClasses = [fullWidth ? "d-flex w-100" : "d-inline-flex align-items-center", className].filter(Boolean).join(" ");

    return (
        <>
            <span
                ref={setReference}
                {...getReferenceProps()}
                className={wrapperClasses}
                style={{
                    WebkitTouchCallout: "none",
                    userSelect: "none",
                }}
                onContextMenu={(e) => e.preventDefault()}
            >
                {children}
            </span>

            {isOpen && (
                <FloatingPortal>
                    <div ref={setFloating} style={{ ...floatingStyles, zIndex: 1080 }} {...getFloatingProps()}>
                        <div
                            className="bg-dark text-white rounded shadow-sm"
                            style={{
                                ...sizeStyles,
                                lineHeight: 1.3,
                                wordBreak: "break-word",
                            }}
                        >
                            {content}
                        </div>
                    </div>
                </FloatingPortal>
            )}
        </>
    );
};
