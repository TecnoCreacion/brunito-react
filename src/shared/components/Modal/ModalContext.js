import { createContext, useContext } from "react";

export const ModalContext = createContext({
    onClose: () => {},
    disableClose: false,
});

export const useModalContext = () => useContext(ModalContext);

export const MODAL_SIZE_CLASSES = {
    sm: "modal-sm",
    md: "",
    lg: "modal-lg",
    xl: "modal-xl",
};
