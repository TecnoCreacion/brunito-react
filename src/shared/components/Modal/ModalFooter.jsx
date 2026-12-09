export const ModalFooter = ({ children, className = "" }) => {
    return <div className={`modal-footer bg-light d-flex justify-content-between align-items-center ${className}`.trim()}>{children}</div>;
};
