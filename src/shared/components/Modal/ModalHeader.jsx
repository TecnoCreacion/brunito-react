import { useModalContext } from "./ModalContext";

export const ModalHeader = ({ children, className = "", showClose = true }) => {
    const { onClose, disableClose } = useModalContext();

    return (
        <div className={`modal-header ${className}`.trim()}>
            {typeof children === "string" ? <h5 className="modal-title">{children}</h5> : children}
            {showClose && <button type="button" className="btn-close" aria-label="Cerrar" onClick={onClose} disabled={disableClose} />}
        </div>
    );
};
