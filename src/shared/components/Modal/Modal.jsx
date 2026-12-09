import { useEffect } from "react";
import { ModalContext, MODAL_SIZE_CLASSES } from "./ModalContext";
import { ModalHeader } from "./ModalHeader";
import { ModalBody } from "./ModalBody";
import { ModalFooter } from "./ModalFooter";

export const Modal = ({ isOpen, onClose, title, footer, size = "lg", centered = true, scrollable = false, closeOnBackdrop = true, disableClose = false, children }) => {
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e) => {
            if (e.key === "Escape" && !disableClose) {
                onClose?.();
            }
        };

        document.body.classList.add("modal-open");
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.classList.remove("modal-open");
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, onClose, disableClose]);

    if (!isOpen) return null;

    const dialogClasses = ["modal-dialog", MODAL_SIZE_CLASSES[size] ?? MODAL_SIZE_CLASSES.lg, centered ? "modal-dialog-centered" : "", scrollable ? "modal-dialog-scrollable" : ""].filter(Boolean).join(" ");

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget && closeOnBackdrop && !disableClose) {
            onClose?.();
        }
    };

    return (
        <ModalContext.Provider value={{ onClose, disableClose }}>
            <div className="modal modal-blur fade show d-block" tabIndex="-1" role="dialog" aria-modal="true" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} onMouseDown={handleBackdropClick}>
                <div className={dialogClasses} role="document">
                    <div className="modal-content shadow-lg border-0">
                        {title && <ModalHeader>{title}</ModalHeader>}
                        {children}
                        {footer && <ModalFooter>{footer}</ModalFooter>}
                    </div>
                </div>
            </div>
        </ModalContext.Provider>
    );
};

Modal.Header = ModalHeader;
Modal.Body = ModalBody;
Modal.Footer = ModalFooter;
