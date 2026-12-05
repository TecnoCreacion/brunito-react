import moment from "moment";
import { IconBell, IconChecks, IconCheck, IconX } from "@tabler/icons-react";

export const NotificationBellDropdown = ({ items = [], unreadCount = 0, onMarkAsRead, onMarkAllAsRead, isMarkingAll = false, onAcceptInvitation, onRejectInvitation, isResponding = false, respondingCompanyId = null }) => {
    return (
        <div className="nav-item dropdown me-2">
            <button type="button" className="nav-link px-2 position-relative btn btn-link text-reset text-decoration-none d-inline-flex align-items-center justify-content-center" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-label="Mostrar notificaciones" aria-expanded="false">
                <IconBell size={20} />
                {unreadCount > 0 && (
                    <span
                        className="badge bg-red text-white badge-pill position-absolute"
                        style={{
                            top: "2px",
                            right: "2px",
                            fontSize: "0.62rem",
                            padding: "0.18rem 0.35rem",
                            lineHeight: 1,
                        }}
                    >
                        {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                )}
            </button>

            <div className="dropdown-menu dropdown-menu-arrow dropdown-menu-end dropdown-menu-card shadow-lg" style={{ width: "350px", maxWidth: "92vw" }}>
                <div className="card border-0">
                    <div className="card-header d-flex align-items-center justify-content-between py-2">
                        <h3 className="card-title mb-0 fs-4">Notificaciones</h3>
                        {unreadCount > 0 && (
                            <button type="button" className="btn btn-sm btn-ghost-primary d-inline-flex align-items-center gap-1 py-1 px-2" onClick={onMarkAllAsRead} disabled={isMarkingAll}>
                                <IconChecks size={14} />
                                <span>Marcar leídas</span>
                            </button>
                        )}
                    </div>

                    <div className="list-group list-group-flush overflow-auto" style={{ maxHeight: "340px" }}>
                        {items.length === 0 ? (
                            <div className="list-group-item text-center text-muted py-4 small">No tienes notificaciones recientes.</div>
                        ) : (
                            items.map((item) => {
                                const isPendingInvite = item.category === "company_invitation" && item.status === "pending";
                                const isCurrentLoading = isResponding && Number(respondingCompanyId) === Number(item.companyId);

                                return (
                                    <div
                                        key={item.id}
                                        className={`list-group-item ${!item.isRead ? "bg-primary-lt" : ""}`}
                                        onClick={() => {
                                            if (!item.isRead && !isPendingInvite) {
                                                onMarkAsRead?.(item.id);
                                            }
                                        }}
                                        style={{ cursor: !item.isRead && !isPendingInvite ? "pointer" : "default" }}
                                    >
                                        <div className="d-flex justify-content-between align-items-start gap-2">
                                            <div className="fw-semibold text-dark small">{item.title}</div>
                                            {!item.isRead && <span className="badge bg-primary badge-dot flex-shrink-0 mt-1" />}
                                        </div>

                                        <div className="text-muted small mt-1">{item.message}</div>

                                        {isPendingInvite && (
                                            <div className="d-flex align-items-center gap-2 mt-2">
                                                <button
                                                    type="button"
                                                    className="btn btn-xs btn-primary d-inline-flex align-items-center gap-1"
                                                    disabled={isCurrentLoading}
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        onAcceptInvitation?.(item.companyId);
                                                    }}
                                                >
                                                    <IconCheck size={13} />
                                                    <span>Aceptar</span>
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-xs btn-outline-secondary d-inline-flex align-items-center gap-1"
                                                    disabled={isCurrentLoading}
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        onRejectInvitation?.(item.companyId);
                                                    }}
                                                >
                                                    <IconX size={13} />
                                                    <span>Rechazar</span>
                                                </button>
                                            </div>
                                        )}

                                        {item.category === "company_invitation" && item.status && item.status !== "pending" && (
                                            <div className="mt-1">
                                                <span className={`badge ${item.status === "accepted" ? "bg-success-lt text-success" : "bg-secondary-lt text-secondary"}`}>{item.status === "accepted" ? "Aceptada" : "Rechazada"}</span>
                                            </div>
                                        )}

                                        {item.createdAt && (
                                            <div className="text-muted mt-1" style={{ fontSize: "0.7rem" }}>
                                                {moment(item.createdAt).fromNow()}
                                            </div>
                                        )}
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
