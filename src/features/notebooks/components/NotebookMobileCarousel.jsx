import { useMemo, useRef } from "react";
import { NotebookCard } from "./NotebookCard";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";

export const NotebookMobileCarousel = (props) => {
    const { notebooks = [], unlockedNotesMap = {} } = props;
    const carouselRef = useRef(null);

    const sortedNotebooks = useMemo(() => {
        const pinned = notebooks.find((n) => n.isPinned);
        const unpinned = notebooks.filter((n) => !n.isPinned);
        return pinned ? [pinned, ...unpinned] : unpinned;
    }, [notebooks]);

    const handleScroll = (direction) => {
        if (carouselRef.current) {
            const scrollAmount = window.innerWidth * 0.85;
            carouselRef.current.scrollBy({
                left: direction === "left" ? -scrollAmount : scrollAmount,
                behavior: "smooth",
            });
        }
    };

    return (
        <div className="position-relative">
            <button className="btn btn-icon btn-light position-fixed top-50 start-0 translate-middle-y shadow-lg" onClick={() => handleScroll("left")} style={{ zIndex: 1050, marginLeft: "4px", borderRadius: "50%" }} aria-label="Anterior libreta">
                <IconChevronLeft size={20} />
            </button>

            <div
                ref={carouselRef}
                className="d-flex overflow-x-auto pb-3 gap-3 hide-scrollbar"
                style={{
                    scrollSnapType: "x mandatory",
                    WebkitOverflowScrolling: "touch",
                    scrollBehavior: "smooth",
                }}
            >
                {sortedNotebooks.map((notebook, index) => {
                    const isFirstUnpinned = index === 0 || Boolean(sortedNotebooks[index - 1]?.isPinned);
                    const isLast = index === sortedNotebooks.length - 1;

                    return (
                        <div
                            key={notebook.id}
                            className="flex-shrink-0 position-relative"
                            style={{
                                width: "85vw",
                                scrollSnapAlign: "center",
                            }}
                        >
                            <NotebookCard {...props} notebook={notebook} unlockedNotes={unlockedNotesMap?.[notebook.id]?.notes ?? null} isFirstInBoard={notebook.isPinned || isFirstUnpinned} isLastInBoard={notebook.isPinned || isLast} isMobileLayout={true} />
                        </div>
                    );
                })}
            </div>

            <button className="btn btn-icon btn-light position-fixed top-50 end-0 translate-middle-y shadow-lg" onClick={() => handleScroll("right")} style={{ zIndex: 1050, marginRight: "4px", borderRadius: "50%" }} aria-label="Siguiente libreta">
                <IconChevronRight size={20} />
            </button>
        </div>
    );
};
