import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { IconArrowsHorizontal, IconArrowsLeftRight, IconCheck, IconChevronDown, IconChevronLeft, IconChevronRight, IconChevronsLeft, IconChevronsRight, IconChevronUp, IconDotsVertical, IconEdit, IconEye, IconLock, IconLockOpen, IconPaperclip, IconPinFilled, IconPlus, IconSearch, IconTrash, IconX } from "@tabler/icons-react";
import { Tooltip } from "@/shared/components/Tooltip/Tooltip";
import { NoteListItem } from "./NoteListItem";
import { alerts } from "@/shared/utils/alerts";
import { NOTEBOOK_THEMES } from "../constants/notebookConstants";

const SIZE_ORDER = ["sm", "md", "lg"];
const SIZE_LABELS = { sm: "Pequeño (SM)", md: "Mediano (MD)", lg: "Grande (LG)" };

const formatDate = (dateString) => {
    if (!dateString) return "";
    try {
        return new Date(dateString).toLocaleDateString("es-CL", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        });
    } catch {
        return dateString;
    }
};

export const NotebookCard = ({
    notebook,
    isBeingDragged = false,
    dragDirection = null,
    onDragStart,
    deletingId = null,
    canPinMore = true,
    onTogglePin,
    onView,
    onEdit,
    onDelete,
    onUpdateSize,
    onMoveOrder, // (notebookId, 'left' | 'right') => void
    onConfirmOrder, // () => Promise<void> | void
    isFirstInBoard = false,
    isLastInBoard = false,
    onRequestLockAction,
    unlockedNotes = null,
    onRelockSession,
    onAddNote,
    onEditNote,
    onDeleteNote,
    onReorderNote,
    isMobileLayout = false,
}) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [isExpanded, setIsExpanded] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [menuCoords, setMenuCoords] = useState({ top: 0, left: 0 });

    // Modos interactivos en tarjeta: null | 'resize' | 'reorder'
    const [interactionMode, setInteractionMode] = useState(null);
    const [draftSize, setDraftSize] = useState(notebook.size || "md");

    const kebabBtnRef = useRef(null);
    const dropdownRef = useRef(null);

    useEffect(() => {
        setDraftSize(notebook.size || "md");
    }, [notebook.size]);

    const activeSize = interactionMode === "resize" ? draftSize : notebook.size || "md";
    const sizeIndex = Math.max(0, SIZE_ORDER.indexOf(activeSize));
    const canDecreaseSize = sizeIndex > 0;
    const canIncreaseSize = sizeIndex < SIZE_ORDER.length - 1;

    const isThisDeleting = deletingId === notebook.id;
    const isContentHidden = notebook.isLocked && !Array.isArray(unlockedNotes);
    const notebookNotes = notebook.isLocked ? unlockedNotes || [] : notebook.notes || [];
    const isSearching = searchTerm.trim().length > 0;

    // Posiciona el portal del menú para que nunca quede recortado por el card
    const openMenu = () => {
        if (kebabBtnRef.current) {
            const rect = kebabBtnRef.current.getBoundingClientRect();
            const menuWidth = 205;
            const left = Math.max(8, Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - 8));
            setMenuCoords({
                top: rect.bottom + 4,
                left,
            });
        }
        setIsMenuOpen(true);
    };

    useEffect(() => {
        if (!isMenuOpen) return;

        const handleClickOutside = (event) => {
            if (kebabBtnRef.current && !kebabBtnRef.current.contains(event.target) && dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsMenuOpen(false);
            }
        };

        const handleViewportChange = () => setIsMenuOpen(false);

        document.addEventListener("mousedown", handleClickOutside);
        window.addEventListener("scroll", handleViewportChange, true);
        window.addEventListener("resize", handleViewportChange);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            window.removeEventListener("scroll", handleViewportChange, true);
            window.removeEventListener("resize", handleViewportChange);
        };
    }, [isMenuOpen]);

    const filteredNotes = notebookNotes.filter((note) => {
        const term = searchTerm.toLowerCase();
        return note.title?.toLowerCase().includes(term) || note.content?.toLowerCase().includes(term);
    });

    const maxLimit = notebook.isPinned && !isMobileLayout ? 10 : 5;
    const hasMoreNotes = filteredNotes.length > maxLimit;
    const visibleNotes = hasMoreNotes && !isExpanded && !isSearching ? filteredNotes.slice(0, maxLimit) : filteredNotes;

    const getThemeClass = (theme) => {
        if (theme === NOTEBOOK_THEMES.WHITE_BLANK) {
            return "bg-white text-dark border-light";
        }
        return "bg-warning-subtle text-dark border-warning-subtle";
    };

    const getEffectiveNotebook = () => (notebook.isLocked ? { ...notebook, notes: notebookNotes } : notebook);

    const handleTogglePinClick = async () => {
        setIsMenuOpen(false);
        if (notebook.isPinned) {
            const isConfirmed = await alerts.confirmDelete("¿Desfijar libreta?", "La libreta volverá a su tamaño normal en el tablero y dejará de ser la principal.");
            if (!isConfirmed) return;
        }
        onTogglePin?.(notebook.id, !notebook.isPinned);
    };

    const handleViewClick = () => {
        setIsMenuOpen(false);
        if (isContentHidden) {
            onRequestLockAction?.(notebook, "unlock-view");
            return;
        }
        (onView || onEdit)?.(getEffectiveNotebook());
    };

    const handleEditClick = () => {
        setIsMenuOpen(false);
        if (isContentHidden) {
            onRequestLockAction?.(notebook, "unlock-view");
            return;
        }
        onEdit?.(getEffectiveNotebook());
    };

    const handleDecreaseSize = () => {
        if (!canDecreaseSize) return;
        const nextSize = SIZE_ORDER[sizeIndex - 1];
        setDraftSize(nextSize);
        onUpdateSize?.(notebook.id, { size: nextSize }, { previewOnly: true });
    };

    const handleIncreaseSize = () => {
        if (!canIncreaseSize) return;
        const nextSize = SIZE_ORDER[sizeIndex + 1];
        setDraftSize(nextSize);
        onUpdateSize?.(notebook.id, { size: nextSize }, { previewOnly: true });
    };

    const handleConfirmSize = () => {
        onUpdateSize?.(notebook.id, { size: draftSize }, { previewOnly: false });
        setInteractionMode(null);
    };

    const handleConfirmOrderClick = async () => {
        await onConfirmOrder?.();
        setInteractionMode(null);
    };

    return (
        <div
            className={`card shadow-sm position-relative p-3 h-100 notebook-card flex-column d-flex ${getThemeClass(notebook.colorTheme)} ${isThisDeleting ? "opacity-50" : ""}`}
            style={{
                borderRadius: "4px",
                boxShadow: interactionMode ? "0 0 0 2px var(--bs-azure), 0 8px 20px rgba(0,0,0,0.14)" : notebook.isPinned ? "0 0 0 2px var(--bs-primary), 0 4px 6px rgba(0,0,0,0.07)" : isBeingDragged ? "0 10px 15px rgba(0,0,0,0.15)" : "0 4px 6px rgba(0,0,0,0.07)",
                borderTop: notebook.isPinned || interactionMode ? "none" : "3px solid rgba(0,0,0,0.1)",
                zIndex: isMenuOpen ? 1050 : interactionMode ? 90 : isBeingDragged ? 100 : notebook.isPinned ? 50 : 1,
                overflow: "visible",
            }}
        >
            {/* ==============================================================
                CONTROLES FLOTANTES DE MODO "CAMBIAR TAMAÑO" (2 flechas por lado)
               ============================================================== */}
            {interactionMode === "resize" && (
                <>
                    {/* 2 Flechas Izquierda */}
                    <div className="position-absolute top-50 start-0 translate-middle d-flex flex-column gap-1" style={{ zIndex: 110 }}>
                        <button type="button" className="btn btn-sm btn-primary btn-icon rounded-circle shadow" onClick={handleDecreaseSize} disabled={!canDecreaseSize} title="Reducir tamaño" aria-label="Reducir tamaño">
                            <IconChevronsLeft size={16} />
                        </button>
                        <button type="button" className="btn btn-sm btn-azure btn-icon rounded-circle shadow" onClick={handleIncreaseSize} disabled={!canIncreaseSize} title="Aumentar tamaño" aria-label="Aumentar tamaño">
                            <IconChevronsRight size={16} />
                        </button>
                    </div>

                    {/* 2 Flechas Derecha */}
                    <div className="position-absolute top-50 start-100 translate-middle d-flex flex-column gap-1" style={{ zIndex: 110 }}>
                        <button type="button" className="btn btn-sm btn-azure btn-icon rounded-circle shadow" onClick={handleIncreaseSize} disabled={!canIncreaseSize} title="Aumentar tamaño" aria-label="Aumentar tamaño">
                            <IconChevronsRight size={16} />
                        </button>
                        <button type="button" className="btn btn-sm btn-primary btn-icon rounded-circle shadow" onClick={handleDecreaseSize} disabled={!canDecreaseSize} title="Reducir tamaño" aria-label="Reducir tamaño">
                            <IconChevronsLeft size={16} />
                        </button>
                    </div>

                    {/* Botón Central de Confirmación */}
                    <div className="position-absolute top-50 start-50 translate-middle bg-white border shadow-lg rounded-3 p-3 text-center" style={{ zIndex: 115, minWidth: "200px" }}>
                        <div className="small text-muted fw-semibold text-uppercase mb-1">Tamaño actual</div>
                        <div className="fw-bold text-dark mb-2">{SIZE_LABELS[activeSize] || activeSize.toUpperCase()}</div>
                        <button type="button" className="btn btn-sm btn-success w-100 d-inline-flex align-items-center justify-content-center gap-1" onClick={handleConfirmSize}>
                            <IconCheck size={16} />
                            <span>Confirmar tamaño</span>
                        </button>
                    </div>
                </>
            )}

            {/* ==============================================================
                CONTROLES FLOTANTES DE MODO "CAMBIAR ORDEN" (1 flecha por lado)
               ============================================================== */}
            {interactionMode === "reorder" && (
                <>
                    {/* 1 Flecha Izquierda */}
                    <button type="button" className="btn btn-primary btn-icon rounded-circle shadow position-absolute top-50 start-0 translate-middle" style={{ zIndex: 110 }} onClick={() => onMoveOrder?.(notebook.id, "left")} disabled={isFirstInBoard} title="Mover a la izquierda" aria-label="Mover a la izquierda">
                        <IconChevronLeft size={18} />
                    </button>

                    {/* 1 Flecha Derecha */}
                    <button type="button" className="btn btn-primary btn-icon rounded-circle shadow position-absolute top-50 start-100 translate-middle" style={{ zIndex: 110 }} onClick={() => onMoveOrder?.(notebook.id, "right")} disabled={isLastInBoard} title="Mover a la derecha" aria-label="Mover a la derecha">
                        <IconChevronRight size={18} />
                    </button>

                    {/* Botón Central de Confirmación */}
                    <div className="position-absolute top-50 start-50 translate-middle bg-white border shadow-lg rounded-3 p-3 text-center" style={{ zIndex: 115, minWidth: "200px" }}>
                        <div className="small text-muted fw-semibold text-uppercase mb-2">Mover posición</div>
                        <button type="button" className="btn btn-sm btn-success w-100 d-inline-flex align-items-center justify-content-center gap-1" onClick={handleConfirmOrderClick}>
                            <IconCheck size={16} />
                            <span>Confirmar orden</span>
                        </button>
                    </div>
                </>
            )}

            {/* Borde de redimensionamiento horizontal (arrastre libre desktop) */}
            {!isMobileLayout && onDragStart && !notebook.isPinned && !interactionMode && (
                <div
                    className="position-absolute top-0 end-0 h-100 transition-base"
                    style={{
                        width: "8px",
                        cursor: "ew-resize",
                        zIndex: 10,
                        backgroundColor: isBeingDragged && dragDirection === "right" ? "var(--bs-primary)" : "transparent",
                        borderTopRightRadius: "4px",
                        borderBottomRightRadius: "4px",
                    }}
                    onMouseDown={(e) => onDragStart(e, notebook, "right")}
                    onMouseEnter={(e) => (e.target.style.backgroundColor = "rgba(13, 110, 253, 0.5)")}
                    onMouseLeave={(e) => {
                        if (!(isBeingDragged && dragDirection === "right")) e.target.style.backgroundColor = "transparent";
                    }}
                    title="Arrastrar para ajustar ancho"
                />
            )}

            {/* Clip superior de arrastre */}
            {!isMobileLayout && (
                <div
                    className="position-absolute top-0 start-50 translate-middle-x px-3"
                    style={{
                        marginTop: "-12px",
                        color: "#6c757d",
                        cursor: notebook.isPinned ? "not-allowed" : "grab",
                        zIndex: 5,
                    }}
                    title={notebook.isPinned ? "Libreta fijada (No se puede mover)" : "Arrastrar libreta"}
                    onMouseDown={(e) => {
                        if (notebook.isPinned || interactionMode) {
                            e.preventDefault();
                            e.stopPropagation();
                            return;
                        }
                        onDragStart?.(e, notebook, "header");
                    }}
                >
                    {notebook.isPinned ? <IconPinFilled size={24} className="text-primary" /> : <IconPaperclip size={24} className="transform-rotate-45 text-secondary opacity-75" />}
                </div>
            )}

            <div className="card-body d-flex flex-column pt-2 p-0 mt-1 h-100" style={{ minHeight: 0 }}>
                {/* Cabecera: Título + Menú de 3 puntos verticales */}
                <div className="d-flex justify-content-between align-items-start mb-2 flex-shrink-0">
                    <div className="overflow-hidden me-2" style={{ maxWidth: "82%" }}>
                        <div className="d-flex align-items-center gap-1">
                            {notebook.isLocked && (
                                <Tooltip content={isContentHidden ? "Libreta encriptada" : "Desbloqueada en esta sesión"} position="top">
                                    <span className={isContentHidden ? "text-warning" : "text-success"}>{isContentHidden ? <IconLock size={16} /> : <IconLockOpen size={16} />}</span>
                                </Tooltip>
                            )}
                            <h3 className="card-title h5 font-weight-bold text-truncate mb-0">{notebook.title || "Sin título"}</h3>
                        </div>

                        <div className="text-muted small fs-6 opacity-75 mt-1 d-flex align-items-center gap-1 text-truncate">
                            <span className="fw-medium text-truncate">{notebook.authorName}</span>
                            {notebook.createdAt && (
                                <>
                                    <span>•</span>
                                    <span>{formatDate(notebook.createdAt)}</span>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Botón 3 puntos verticales */}
                    <div className="position-relative flex-shrink-0" style={{ zIndex: 30 }}>
                        <button ref={kebabBtnRef} type="button" className="btn btn-sm btn-icon btn-ghost-secondary" onClick={() => (isMenuOpen ? setIsMenuOpen(false) : openMenu())} disabled={isThisDeleting || isBeingDragged} aria-label="Opciones de la libreta" aria-expanded={isMenuOpen} title="Opciones">
                            {isThisDeleting ? <span className="spinner-border spinner-border-sm text-danger" role="status" /> : <IconDotsVertical size={18} />}
                        </button>

                        {/* Portal al document.body para que el dropdown jamás sea recortado por el card */}
                        {isMenuOpen &&
                            createPortal(
                                <div
                                    ref={dropdownRef}
                                    className="dropdown-menu show shadow-lg border"
                                    style={{
                                        position: "fixed",
                                        top: `${menuCoords.top}px`,
                                        left: `${menuCoords.left}px`,
                                        minWidth: "205px",
                                        zIndex: 9999,
                                    }}
                                >
                                    <button type="button" className="dropdown-item d-flex align-items-center gap-2" onClick={handleViewClick}>
                                        <IconEye size={16} className="text-primary" />
                                        <span>Ver</span>
                                    </button>

                                    <button type="button" className="dropdown-item d-flex align-items-center gap-2" onClick={handleEditClick}>
                                        <IconEdit size={16} className="text-secondary" />
                                        <span>Editar</span>
                                    </button>

                                    {!isMobileLayout && !notebook.isPinned && (
                                        <button
                                            type="button"
                                            className="dropdown-item d-flex align-items-center gap-2"
                                            onClick={() => {
                                                setIsMenuOpen(false);
                                                setDraftSize(notebook.size || "md");
                                                setInteractionMode("resize");
                                            }}
                                        >
                                            <IconArrowsHorizontal size={16} className="text-indigo" />
                                            <span>Cambiar tamaño</span>
                                        </button>
                                    )}

                                    {!notebook.isPinned && (
                                        <button
                                            type="button"
                                            className="dropdown-item d-flex align-items-center gap-2"
                                            onClick={() => {
                                                setIsMenuOpen(false);
                                                setInteractionMode("reorder");
                                            }}
                                        >
                                            <IconArrowsLeftRight size={16} className="text-azure" />
                                            <span>Cambiar orden</span>
                                        </button>
                                    )}

                                    {!isMobileLayout && (
                                        <button type="button" className="dropdown-item d-flex align-items-center gap-2" onClick={handleTogglePinClick} disabled={!notebook.isPinned && !canPinMore}>
                                            <IconPinFilled size={16} className="text-primary" />
                                            <span>{notebook.isPinned ? "Desfijar" : "Fijar al inicio"}</span>
                                        </button>
                                    )}

                                    {!notebook.isLocked ? (
                                        <button
                                            type="button"
                                            className="dropdown-item d-flex align-items-center gap-2"
                                            onClick={() => {
                                                setIsMenuOpen(false);
                                                onRequestLockAction?.(notebook, "lock");
                                            }}
                                        >
                                            <IconLock size={16} className="text-warning" />
                                            <span>Bloquear y encriptar</span>
                                        </button>
                                    ) : (
                                        <>
                                            {isContentHidden ? (
                                                <button
                                                    type="button"
                                                    className="dropdown-item d-flex align-items-center gap-2"
                                                    onClick={() => {
                                                        setIsMenuOpen(false);
                                                        onRequestLockAction?.(notebook, "unlock-view");
                                                    }}
                                                >
                                                    <IconLockOpen size={16} className="text-success" />
                                                    <span>Desbloquear para ver</span>
                                                </button>
                                            ) : (
                                                <button
                                                    type="button"
                                                    className="dropdown-item d-flex align-items-center gap-2"
                                                    onClick={() => {
                                                        setIsMenuOpen(false);
                                                        onRelockSession?.(notebook.id);
                                                    }}
                                                >
                                                    <IconLock size={16} className="text-warning" />
                                                    <span>Volver a ocultar</span>
                                                </button>
                                            )}

                                            <button
                                                type="button"
                                                className="dropdown-item d-flex align-items-center gap-2"
                                                onClick={() => {
                                                    setIsMenuOpen(false);
                                                    onRequestLockAction?.(notebook, "remove-lock");
                                                }}
                                            >
                                                <IconLockOpen size={16} className="text-secondary" />
                                                <span>Quitar bloqueo</span>
                                            </button>
                                        </>
                                    )}

                                    <div className="dropdown-divider" />

                                    <button
                                        type="button"
                                        className="dropdown-item text-danger d-flex align-items-center gap-2"
                                        onClick={() => {
                                            setIsMenuOpen(false);
                                            onDelete?.(notebook.id);
                                        }}
                                    >
                                        <IconTrash size={16} />
                                        <span>Eliminar</span>
                                    </button>
                                </div>,
                                document.body,
                            )}
                    </div>
                </div>

                <hr className="my-2 opacity-25 flex-shrink-0" />

                {/* Vista Protegida vs Vista Normal de Notas */}
                <div className={`d-flex flex-column flex-grow-1 ${interactionMode ? "opacity-25 pe-none" : ""}`} style={{ minHeight: 0 }}>
                    {isContentHidden ? (
                        <div className="flex-grow-1 d-flex flex-column align-items-center justify-content-center text-center p-4 border rounded border-dashed bg-light bg-opacity-75">
                            <div className="avatar avatar-md bg-warning-lt text-warning mb-2">
                                <IconLock size={24} />
                            </div>
                            <h4 className="mb-1 fw-bold">Libreta Privada Encriptada</h4>
                            <p className="text-muted small mb-3">El contenido de este listado está protegido con contraseña.</p>
                            <button type="button" className="btn btn-sm btn-warning d-inline-flex align-items-center gap-1" onClick={() => onRequestLockAction?.(notebook, "unlock-view")}>
                                <IconLockOpen size={15} />
                                <span>Ingresar contraseña</span>
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="d-flex flex-column gap-2 mb-3 flex-shrink-0" style={{ zIndex: 15, position: "relative" }}>
                                <Tooltip content={`Lienzo para '${notebook.title}'.`} position="top">
                                    <div
                                        className="w-100 cursor-pointer p-2 rounded transition-base border border-dashed border-secondary-subtle bg-light bg-opacity-50 hover-bg-light text-center"
                                        onClick={() => {
                                            if (isBeingDragged) return;
                                            onAddNote?.(getEffectiveNotebook());
                                        }}
                                    >
                                        <p className="card-text text-muted small mb-1 text-truncate">{notebook.description || "Espacio de notas libre..."}</p>
                                        <span className="text-primary small fw-semibold d-flex align-items-center justify-content-center gap-1 opacity-75">
                                            <IconPlus size={14} stroke={2.5} /> Añadir nota
                                        </span>
                                    </div>
                                </Tooltip>

                                {notebookNotes.length > 0 && (
                                    <div className="input-icon position-relative">
                                        <span className="input-icon-addon">
                                            <IconSearch size={14} />
                                        </span>
                                        <input type="text" className="form-control form-control-sm bg-light bg-opacity-50 border-secondary-subtle pe-5" placeholder="Buscar en esta libreta..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} disabled={isThisDeleting || isBeingDragged} />
                                        {isSearching && (
                                            <span className="position-absolute top-50 end-0 translate-middle-y me-2 cursor-pointer text-muted d-flex align-items-center justify-content-center" onClick={() => setSearchTerm("")} title="Limpiar búsqueda" style={{ zIndex: 10, width: "24px", height: "24px" }}>
                                                <IconX size={14} className="hover-text-danger transition-base" />
                                            </span>
                                        )}
                                    </div>
                                )}
                            </div>

                            <div className="notes-container flex-grow-1 overflow-hidden d-flex flex-column" style={{ position: "relative", zIndex: 15, minHeight: 0 }}>
                                {visibleNotes.length > 0 ? (
                                    <div className="d-flex flex-column overflow-y-auto hide-scrollbar pe-1 h-100">
                                        {isSearching && <span className="small text-primary fw-semibold mb-2">Resultados encontrados: {filteredNotes.length}</span>}

                                        {visibleNotes.map((note, index) => (
                                            <NoteListItem
                                                key={note.id}
                                                note={note}
                                                isFirst={index === 0}
                                                isLast={index === visibleNotes.length - 1}
                                                disabled={isThisDeleting || isBeingDragged}
                                                onEdit={async (updatedNote) => {
                                                    if (onEditNote) return await onEditNote(notebook.id, updatedNote);
                                                    return true;
                                                }}
                                                onDelete={async (noteToDelete) => {
                                                    if (onDeleteNote) return await onDeleteNote(notebook.id, noteToDelete.id);
                                                    return true;
                                                }}
                                                onMoveUp={(n) => onReorderNote?.(notebook.id, n, "up")}
                                                onMoveDown={(n) => onReorderNote?.(notebook.id, n, "down")}
                                            />
                                        ))}

                                        {hasMoreNotes && !isSearching && (
                                            <button className="btn btn-sm btn-ghost-secondary w-100 mt-2 d-flex justify-content-center align-items-center gap-1 border-dashed flex-shrink-0" onClick={() => setIsExpanded(!isExpanded)} disabled={isThisDeleting || isBeingDragged}>
                                                {!isExpanded ? (
                                                    <>
                                                        Ver {filteredNotes.length - maxLimit} notas más <IconChevronDown size={14} />
                                                    </>
                                                ) : (
                                                    <>
                                                        Ocultar notas <IconChevronUp size={14} />
                                                    </>
                                                )}
                                            </button>
                                        )}
                                    </div>
                                ) : (
                                    <div className="p-3 text-center text-muted border rounded border-dashed bg-light bg-opacity-50 h-100 d-flex flex-column align-items-center justify-content-center">
                                        <p className="small fst-italic mb-0">{isSearching ? "No se encontraron coincidencias." : "Sin notas registradas."}</p>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};
