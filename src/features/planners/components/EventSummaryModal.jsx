import moment from "moment/min/moment-with-locales";
import { Modal } from "@/shared/components/Modal/Modal";
import { Button } from "@/shared/components/Button";
import { IconCalendarEvent, IconClock, IconTag, IconAlignLeft, IconPencil } from "@tabler/icons-react";

export const EventSummaryModal = ({ isOpen, event, onClose, onEdit }) => {
    if (!event) return null;

    const startMoment = moment(event.start);
    const endMoment = moment(event.end || event.start);
    const isSameDay = startMoment.isSame(endMoment, "day");

    const dateLabel = isSameDay ? startMoment.format("dddd D [de] MMMM, YYYY") : `${startMoment.format("D [de] MMM")} - ${endMoment.format("D [de] MMM, YYYY")}`;

    const timeLabel = event.allDay ? "Todo el día" : `${startMoment.format("HH:mm")} - ${endMoment.format("HH:mm")} hrs`;

    const eventTags = event.tags || [];
    const themeColor = eventTags[0]?.color || "primary";

    const handleEditClick = () => {
        onClose();
        if (onEdit) onEdit(event.id);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="md">
            <div className={`modal-status bg-${themeColor}`} />

            <Modal.Header>
                <div className="d-flex align-items-center gap-2 min-w-0">
                    <span className={`avatar avatar-sm bg-${themeColor}-lt text-${themeColor}`}>
                        <IconCalendarEvent size={20} />
                    </span>
                    <span className="text-truncate">{event.title}</span>
                </div>
            </Modal.Header>

            <Modal.Body>
                <div className="card bg-light-lt border-0 mb-3">
                    <div className="card-body p-3 d-flex flex-column gap-2">
                        <div className="d-flex align-items-center gap-2 text-body">
                            <IconCalendarEvent size={18} className="text-primary flex-shrink-0" />
                            <span className="fw-medium text-capitalize">{dateLabel}</span>
                        </div>

                        <div className="d-flex align-items-center gap-2 text-secondary">
                            <IconClock size={18} className="text-primary flex-shrink-0" />
                            <span>{timeLabel}</span>
                        </div>
                    </div>
                </div>

                <div className="mb-3">
                    <div className="d-flex align-items-center gap-1 text-muted small fw-bold text-uppercase mb-1">
                        <IconAlignLeft size={14} />
                        <span>Descripción / Notas</span>
                    </div>
                    {event.description ? (
                        <p className="text-body mb-0" style={{ whiteSpace: "pre-line" }}>
                            {event.description}
                        </p>
                    ) : (
                        <p className="text-muted fst-italic small mb-0">Sin descripción registrada.</p>
                    )}
                </div>

                <div>
                    <div className="d-flex align-items-center gap-1 text-muted small fw-bold text-uppercase mb-2">
                        <IconTag size={14} />
                        <span>Etiquetas</span>
                    </div>
                    {eventTags.length > 0 ? (
                        <div className="d-flex flex-wrap gap-1">
                            {eventTags.map((tag) => (
                                <span key={tag.id} className={`badge bg-${tag.color || "secondary"}-lt`} style={{ opacity: 0.85 }}>
                                    {tag.name}
                                </span>
                            ))}
                        </div>
                    ) : (
                        <span className="text-muted fst-italic small">Sin etiquetas asignadas.</span>
                    )}
                </div>
            </Modal.Body>

            <Modal.Footer className="bg-light">
                <button type="button" className="btn btn-link link-secondary" onClick={onClose}>
                    Cerrar
                </button>

                {onEdit && (
                    <Button type="button" variant="primary" onClick={handleEditClick} className="d-flex align-items-center gap-1">
                        <IconPencil size={16} />
                        <span>Editar Recordatorio</span>
                    </Button>
                )}
            </Modal.Footer>
        </Modal>
    );
};
