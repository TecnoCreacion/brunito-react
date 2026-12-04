import { createContext, useContext, useEffect } from "react";

const ModalContext = createContext({ onClose: () => {}, disableClose: false });

const SIZE_CLASSES = {
    sm: "modal-sm",
    md: "",
    lg: "modal-lg",
    xl: "modal-xl",
};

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

    const dialogClasses = ["modal-dialog", SIZE_CLASSES[size] ?? SIZE_CLASSES.lg, centered ? "modal-dialog-centered" : "", scrollable ? "modal-dialog-scrollable" : ""].filter(Boolean).join(" ");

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
                        {title && <Modal.Header>{title}</Modal.Header>}
                        {children}
                        {footer && <Modal.Footer>{footer}</Modal.Footer>}
                    </div>
                </div>
            </div>
        </ModalContext.Provider>
    );
};

Modal.Header = function ModalHeader({ children, className = "", showClose = true }) {
    const { onClose, disableClose } = useContext(ModalContext);

    return (
        <div className={`modal-header ${className}`.trim()}>
            {typeof children === "string" ? <h5 className="modal-title">{children}</h5> : children}
            {showClose && <button type="button" className="btn-close" aria-label="Cerrar" onClick={onClose} disabled={disableClose} />}
        </div>
    );
};

Modal.Body = function ModalBody({ children, className = "" }) {
    return <div className={`modal-body ${className}`.trim()}>{children}</div>;
};

Modal.Footer = function ModalFooter({ children, className = "" }) {
    return <div className={`modal-footer bg-light d-flex justify-content-between align-items-center ${className}`.trim()}>{children}</div>;
};
