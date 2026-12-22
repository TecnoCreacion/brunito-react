import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { IconDotsVertical } from "@tabler/icons-react";

const VARIANT_TEXT_CLASS = {
    default: "text-body",
    primary: "text-primary",
    secondary: "text-secondary",
    success: "text-success",
    danger: "text-danger",
    warning: "text-warning",
    info: "text-info",
    azure: "text-azure",
    teal: "text-teal",
    muted: "text-muted",
};

export const ActionDropdown = ({ actions = [], label = null, triggerIcon: TriggerIcon = IconDotsVertical, triggerClassName = "btn btn-sm btn-outline-secondary btn-icon", triggerTitle = "Acciones", align = "end", menuMinWidth = "190px", disabled = false }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [menuStyle, setMenuStyle] = useState(null);

    const triggerRef = useRef(null);
    const menuRef = useRef(null);

    const visibleActions = actions.filter((action) => action && !action.hidden);

    const updateMenuPosition = useCallback(() => {
        if (!triggerRef.current) return;

        const rect = triggerRef.current.getBoundingClientRect();
        const estimatedMenuHeight = visibleActions.length * 36 + 16;
        const spaceBelow = window.innerHeight - rect.bottom;
        const openUpward = spaceBelow < estimatedMenuHeight && rect.top > estimatedMenuHeight;

        const numericMinWidth = parseFloat(menuMinWidth) || 190;

        let left = align === "end" ? rect.right - numericMinWidth : rect.left;
        // Evitar que se salga por los bordes laterales de la pantalla
        left = Math.max(8, Math.min(left, window.innerWidth - numericMinWidth - 8));

        const top = openUpward ? rect.top - 6 : rect.bottom + 4;

        setMenuStyle({
            position: "fixed",
            top: `${top}px`,
            left: `${left}px`,
            minWidth: menuMinWidth,
            transform: openUpward ? "translateY(-100%)" : "none",
            zIndex: 2050,
        });
    }, [align, menuMinWidth, visibleActions.length]);

    useEffect(() => {
        if (!isOpen) return;

        updateMenuPosition();

        const handleClickOutside = (event) => {
            if (triggerRef.current?.contains(event.target) || menuRef.current?.contains(event.target)) {
                return;
            }
            setIsOpen(false);
        };

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setIsOpen(false);
            }
        };

        const handleReposition = () => {
            setIsOpen(false);
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleKeyDown);
        window.addEventListener("resize", handleReposition);
        window.addEventListener("scroll", handleReposition, true);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("resize", handleReposition);
            window.removeEventListener("scroll", handleReposition, true);
        };
    }, [isOpen, updateMenuPosition]);

    if (visibleActions.length === 0) return null;

    const handleToggle = (e) => {
        e.stopPropagation();
        if (disabled) return;
        setIsOpen((prev) => !prev);
    };

    const handleActionClick = (e, action) => {
        e.stopPropagation();
        if (action.disabled) return;
        setIsOpen(false);
        action.onClick?.(e);
    };

    return (
        <>
            <button ref={triggerRef} type="button" className={`${triggerClassName} ${isOpen ? "show" : ""}`.trim()} title={triggerTitle} aria-label={triggerTitle} aria-expanded={isOpen} disabled={disabled} onClick={handleToggle}>
                <TriggerIcon size={16} />
                {label && <span className="ms-1">{label}</span>}
            </button>

            {isOpen &&
                menuStyle &&
                createPortal(
                    <div ref={menuRef} className="dropdown-menu show shadow-sm" style={menuStyle}>
                        {visibleActions.map((action, index) => {
                            if (action.divider) {
                                return <div key={`divider-${index}`} className="dropdown-divider my-1" />;
                            }

                            const Icon = action.icon;
                            const textClass = VARIANT_TEXT_CLASS[action.variant] || VARIANT_TEXT_CLASS.default;

                            return (
                                <button key={action.key || action.label || index} type="button" className={`dropdown-item d-flex align-items-center gap-2 ${textClass} ${action.className || ""}`.trim()} disabled={Boolean(action.disabled)} onClick={(e) => handleActionClick(e, action)}>
                                    {Icon && <Icon size={16} className="flex-shrink-0" />}
                                    <span className="text-truncate">{action.label}</span>
                                </button>
                            );
                        })}
                    </div>,
                    document.body,
                )}
        </>
    );
};
