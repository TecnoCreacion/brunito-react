import { useState } from "react";
import { IconCalendarEvent, IconTags, IconGift, IconCheck, IconPlus, IconChevronRight, IconX, IconTrash, IconPin, IconPinFilled } from "@tabler/icons-react";

const MONTHS_SHORT = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

const getFixedTaskBadge = (task) => {
    const color = task.tags?.[0]?.color || (task.recurrenceType === "monthly_reminder" ? "success" : "primary");
    if (task.recurrenceType === "monthly_reminder") {
        const day = task.rules?.[0]?.dayOfMonth;
        return { label: day ? `Día ${day}` : "Mensual", color };
    }
    return { label: "Turno", color };
};

export const SidebarWidget = ({ fixedTasks = [], importantDates = [], tags = [], selectedTags = [], onToggleTag, onClearTags, onAddFixedTask, onEditFixedTask, onAddImportantDate, onEditImportantDate, onAddTag, onDeleteTag, isLoading }) => {
    const [activeTab, setActiveTab] = useState("fixed"); // "fixed" | "important" | "filters"
    const [isTabPinned, setIsTabPinned] = useState(false);

    const hasActiveFilters = selectedTags.length > 0;

    const uniqueTags = Array.from(new Map(tags.filter((tag) => tag?.name?.trim()).map((tag) => [tag.name.trim().toLowerCase(), tag])).values());

    const handleSelectTab = (tabKey) => {
        setActiveTab(tabKey);
        setIsTabPinned(true); // Al interactuar, se fija en la pestaña elegida
    };

    const handleToggleTagInteraction = (tagId) => {
        setIsTabPinned(true);
        onToggleTag(tagId);
    };

    return (
        <div className="card shadow-sm border-0">
            {/* Cabecera con Pestañas Intercambiables */}
            <div className="card-header bg-light-lt pb-0 pt-2 px-2">
                <ul className="nav nav-tabs card-header-tabs nav-fill w-100" role="tablist">
                    <li className="nav-item" role="presentation">
                        <button type="button" role="tab" aria-selected={activeTab === "fixed"} onClick={() => handleSelectTab("fixed")} className={`nav-link px-2 py-2 d-flex align-items-center justify-content-center gap-1 ${activeTab === "fixed" ? "active fw-bold text-primary" : "text-muted"}`} title="Tareas Fijas">
                            <IconCalendarEvent size={16} />
                            <span className="small">Fijas</span>
                        </button>
                    </li>

                    <li className="nav-item" role="presentation">
                        <button type="button" role="tab" aria-selected={activeTab === "important"} onClick={() => handleSelectTab("important")} className={`nav-link px-2 py-2 d-flex align-items-center justify-content-center gap-1 ${activeTab === "important" ? "active fw-bold text-danger" : "text-muted"}`} title="Fechas Importantes (Cumpleaños, Feriados, Aniversarios)">
                            <IconGift size={16} />
                            <span className="small">Fechas</span>
                        </button>
                    </li>

                    <li className="nav-item" role="presentation">
                        <button type="button" role="tab" aria-selected={activeTab === "filters"} onClick={() => handleSelectTab("filters")} className={`nav-link px-2 py-2 d-flex align-items-center justify-content-center gap-1 position-relative ${activeTab === "filters" ? "active fw-bold text-primary" : "text-muted"}`} title="Filtros por Etiqueta">
                            <IconTags size={16} />
                            <span className="small">Filtros</span>
                            {hasActiveFilters && (
                                <span className="badge bg-primary text-white rounded-pill ms-1" style={{ fontSize: "0.6rem" }}>
                                    {selectedTags.length}
                                </span>
                            )}
                        </button>
                    </li>
                </ul>
            </div>

            {/* Subbarra contextual de acciones de la pestaña activa */}
            <div className="px-3 pt-3 pb-1 d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center gap-1">
                    <span className="text-muted small fw-bold text-uppercase">
                        {activeTab === "fixed" && "Tareas Fijas"}
                        {activeTab === "important" && "Fechas Importantes"}
                        {activeTab === "filters" && "Etiquetas"}
                    </span>
                    <button type="button" onClick={() => setIsTabPinned((prev) => !prev)} className="btn btn-link btn-icon p-0 text-muted" title={isTabPinned ? "Pestaña fijada mientras trabajas" : "Fijar esta pestaña"}>
                        {isTabPinned ? <IconPinFilled size={13} className="text-primary" /> : <IconPin size={13} />}
                    </button>
                </div>

                <div className="d-flex align-items-center gap-1">
                    {activeTab === "filters" && hasActiveFilters && (
                        <button type="button" className="btn btn-sm btn-ghost-secondary px-2 d-flex align-items-center gap-1 text-muted hover-text-danger" onClick={onClearTags} title="Limpiar filtros">
                            <IconX size={14} />
                            <span className="small">Limpiar</span>
                        </button>
                    )}

                    <button
                        type="button"
                        onClick={() => {
                            setIsTabPinned(true);
                            if (activeTab === "fixed") onAddFixedTask?.();
                            if (activeTab === "important") onAddImportantDate?.();
                            if (activeTab === "filters") onAddTag?.();
                        }}
                        className="btn btn-sm btn-primary shadow-sm"
                        title={activeTab === "fixed" ? "Agregar tarea fija" : activeTab === "important" ? "Agregar fecha importante" : "Agregar etiqueta"}
                    >
                        <IconPlus size={16} stroke={2.5} />
                    </button>
                </div>
            </div>

            {/* Contenido de la Pestaña Activa */}
            <div className="card-body pt-2">
                {isLoading ? (
                    <div className="text-center text-muted small py-4">Cargando información...</div>
                ) : (
                    <>
                        {/* TAB 1: TAREAS FIJAS */}
                        {activeTab === "fixed" &&
                            (fixedTasks.length === 0 ? (
                                <p className="text-muted small fst-italic mb-0 text-center py-3">No tienes tareas fijas registradas.</p>
                            ) : (
                                <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                                    {fixedTasks.map((task) => {
                                        const badge = getFixedTaskBadge(task);
                                        return (
                                            <li
                                                key={task.id}
                                                className="p-2 border rounded bg-light d-flex justify-content-between align-items-center cursor-pointer transition-base hover-shadow-sm hover-border-primary"
                                                onClick={() => {
                                                    setIsTabPinned(true);
                                                    onEditFixedTask?.(task);
                                                }}
                                                role="button"
                                                tabIndex={0}
                                            >
                                                <span className="small fw-medium text-truncate me-2">{task.title}</span>
                                                <div className="d-flex align-items-center gap-2 flex-shrink-0">
                                                    <span className={`badge bg-${badge.color}-lt text-${badge.color}`}>{badge.label}</span>
                                                    <IconChevronRight size={14} className="text-muted opacity-50" />
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            ))}

                        {/* TAB 2: FECHAS IMPORTANTES ANUALES */}
                        {activeTab === "important" &&
                            (importantDates.length === 0 ? (
                                <p className="text-muted small fst-italic mb-0 text-center py-3">Agrega cumpleaños, feriados o aniversarios para verlos cada año.</p>
                            ) : (
                                <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                                    {importantDates.map((item) => {
                                        const monthLabel = MONTHS_SHORT[(item.month || 1) - 1] || "";
                                        const dayFormatted = String(item.day || 1).padStart(2, "0");
                                        return (
                                            <li
                                                key={item.id}
                                                className="p-2 border rounded bg-light d-flex justify-content-between align-items-center cursor-pointer transition-base hover-shadow-sm hover-border-danger"
                                                onClick={() => {
                                                    setIsTabPinned(true);
                                                    onEditImportantDate?.(item);
                                                }}
                                                role="button"
                                                tabIndex={0}
                                            >
                                                <span className="small fw-medium text-truncate me-2">{item.title}</span>
                                                <div className="d-flex align-items-center gap-2 flex-shrink-0">
                                                    <span className={`badge bg-${item.color || "danger"}-lt text-${item.color || "danger"}`}>
                                                        {dayFormatted} {monthLabel}
                                                    </span>
                                                    <IconChevronRight size={14} className="text-muted opacity-50" />
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            ))}

                        {/* TAB 3: FILTROS Y ETIQUETAS */}
                        {activeTab === "filters" &&
                            (uniqueTags.length === 0 ? (
                                <p className="text-muted small fst-italic mb-0 text-center py-3">No hay etiquetas registradas.</p>
                            ) : (
                                <div className="d-flex flex-wrap gap-2">
                                    {uniqueTags.map((tag) => {
                                        const isSelected = selectedTags.includes(tag.id);
                                        return (
                                            <div key={tag.id} className="btn-group btn-group-sm shadow-sm" role="group">
                                                <button type="button" onClick={() => handleToggleTagInteraction(tag.id)} className={`btn ${onDeleteTag ? "rounded-start-pill" : "rounded-pill"} d-flex align-items-center gap-1 transition-base ${isSelected ? `btn-${tag.color || "primary"}` : "btn-outline-secondary"}`}>
                                                    {isSelected && <IconCheck size={14} />}
                                                    <span>{tag.name}</span>
                                                </button>
                                                {onDeleteTag && typeof tag.id === "number" && (
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setIsTabPinned(true);
                                                            onDeleteTag(tag);
                                                        }}
                                                        className={`btn rounded-end-pill px-2 transition-base ${isSelected ? `btn-${tag.color || "primary"}` : "btn-outline-secondary"}`}
                                                        title={`Eliminar etiqueta "${tag.name}"`}
                                                    >
                                                        <IconTrash size={12} />
                                                    </button>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            ))}
                    </>
                )}
            </div>
        </div>
    );
};
