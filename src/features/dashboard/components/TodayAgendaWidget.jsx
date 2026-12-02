import { Link } from "react-router-dom";
import { IconClock, IconArrowRight, IconCalendarCheck } from "@tabler/icons-react";
import moment from "moment";
import "moment/locale/es";

export const TodayAgendaWidget = ({ todayEvents = [], upcomingEvents = [], onSelectEvent }) => {
    return (
        <div className="card shadow-sm border-0 h-100">
            <div className="card-header d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center gap-2">
                    <IconCalendarCheck size={20} className="text-primary" />
                    <h3 className="card-title mb-0">Agenda de Hoy</h3>
                </div>

                <Link to="/planners" className="btn btn-sm btn-ghost-primary d-inline-flex align-items-center gap-1">
                    <span>Ver calendario</span>
                    <IconArrowRight size={14} />
                </Link>
            </div>

            <div className="list-group list-group-flush">
                {todayEvents.length === 0 ? (
                    <div className="list-group-item text-center py-4 text-muted">No tienes recordatorios programados para hoy.</div>
                ) : (
                    todayEvents.map((event) => {
                        const startTime = moment(event.start).format("HH:mm");
                        const endTime = moment(event.end || event.start).format("HH:mm");
                        const themeColor = event.color || "primary";

                        return (
                            <div key={event.id} className="list-group-item list-group-item-action d-flex align-items-center justify-content-between gap-3 py-3" style={{ cursor: onSelectEvent ? "pointer" : "default" }} onClick={() => onSelectEvent && onSelectEvent(event.id)}>
                                <div className="d-flex align-items-center gap-3 min-width-0">
                                    <span className={`badge bg-${themeColor}`} style={{ width: "6px", height: "32px", padding: 0 }} aria-hidden="true" />
                                    <div className="text-truncate">
                                        <div className="fw-bold text-truncate">{event.title}</div>
                                        <div className="text-muted small d-flex align-items-center gap-1 mt-1">
                                            <IconClock size={13} />
                                            <span>
                                                {startTime} - {endTime}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="d-flex flex-wrap justify-content-end gap-1 flex-shrink-0">
                                    {(event.tags || []).map((tag) => (
                                        <span key={tag.id} className={`badge bg-${tag.color || "primary"}-lt text-${tag.color || "primary"}`}>
                                            {tag.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            {upcomingEvents.length > 0 && (
                <>
                    <div className="card-header bg-light py-2">
                        <span className="text-muted small fw-bold text-uppercase">Próximos Compromisos</span>
                    </div>

                    <div className="list-group list-group-flush">
                        {upcomingEvents.map((event) => (
                            <div key={event.id} className="list-group-item list-group-item-action d-flex align-items-center justify-content-between py-2" style={{ cursor: onSelectEvent ? "pointer" : "default" }} onClick={() => onSelectEvent && onSelectEvent(event.id)}>
                                <span className="fw-medium text-truncate me-2">{event.title}</span>
                                <span className="badge bg-secondary-lt text-secondary flex-shrink-0">{moment(event.start).format("DD/MM HH:mm")}</span>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};
