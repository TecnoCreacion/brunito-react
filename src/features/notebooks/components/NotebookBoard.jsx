import { useEffect, useState } from "react";
import { useMediaQuery } from "@/shared/hooks/useMediaQuery";
import { NotebookDesktopGrid } from "./NotebookDesktopGrid";
import { NotebookMobileCarousel } from "./NotebookMobileCarousel";

export const NotebookBoard = (props) => {
    const { notebooks = [], onUpdateSize, onReorder } = props;
    const isMobile = useMediaQuery("(max-width: 767px)");

    const [orderedNotebooks, setOrderedNotebooks] = useState(notebooks);

    useEffect(() => {
        setOrderedNotebooks(notebooks);
    }, [notebooks]);

    if (orderedNotebooks.length === 0) {
        return (
            <div className="text-center p-5 text-muted">
                <p>No hay libretas creadas en este tablero. ¡Agrega una nueva para comenzar!</p>
            </div>
        );
    }

    const handleCardSizeChange = (notebookId, newData, { previewOnly = false } = {}) => {
        setOrderedNotebooks((prev) => prev.map((nb) => (nb.id === notebookId ? { ...nb, ...newData } : nb)));

        if (!previewOnly) {
            onUpdateSize?.(notebookId, newData);
        }
    };

    const handleMoveOrder = (notebookId, direction) => {
        setOrderedNotebooks((prev) => {
            const index = prev.findIndex((nb) => nb.id === notebookId);
            if (index === -1) return prev;

            const targetIndex = direction === "left" ? index - 1 : index + 1;
            if (targetIndex < 0 || targetIndex >= prev.length) return prev;
            if (prev[targetIndex].isPinned) return prev;

            const next = [...prev];
            const [moved] = next.splice(index, 1);
            next.splice(targetIndex, 0, moved);
            return next;
        });
    };

    const handleConfirmOrder = async () => {
        await onReorder?.(orderedNotebooks);
    };

    const sharedBoardProps = {
        ...props,
        notebooks: orderedNotebooks,
        onUpdateSize: handleCardSizeChange,
        onMoveOrder: handleMoveOrder,
        onConfirmOrder: handleConfirmOrder,
    };

    if (isMobile) {
        return <NotebookMobileCarousel {...sharedBoardProps} />;
    }

    return <NotebookDesktopGrid {...sharedBoardProps} />;
};
