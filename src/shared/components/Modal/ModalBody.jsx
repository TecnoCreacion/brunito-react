export const ModalBody = ({ children, className = "" }) => {
    return <div className={`modal-body ${className}`.trim()}>{children}</div>;
};
