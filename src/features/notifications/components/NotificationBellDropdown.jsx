import moment from "moment";
import { useNavigate } from "react-router-dom";
import { IconBell, IconChecks, IconCheck, IconX, IconArrowRight, IconUserEdit } from "@tabler/icons-react";

const INVITATION_CATEGORY_META = {
    company_invitation: {
        getTargetKey: (item) => `company-${item.companyId}`,
        unreadBgClass: "bg-primary-lt",
        dotClass: "bg-primary",
        acceptBtnClass: "btn-primary",
        acceptLabel: "Aceptar",
        acceptedLabel: "Aceptada",
    },
    family_invitation: {
        getTargetKey: (item) => `family-${item.familyId}`,
        unreadBgClass: "bg-teal-lt",
        dotClass: "bg-teal",
        acceptBtnClass: "btn-teal",
        acceptLabel: "Autorizar",
        acceptedLabel: "Vinculada",
    },
};

export const NotificationBellDropdown = ({ items = [], unreadCount = 0, onMarkAsRead, onMarkAllAsRead, isMarkingAll = false, onRespondInvitation, onAcceptInvitation, onRejectInvitation, respondingTargetKey = null, isResponding = false, respondingCompanyId = null }) => {
    const navigate = useNavigate();

    const handleDecision = (e, item, decision) => {
        e.stopPropagation();

        if (onRespondInvitation) {
            onRespondInvitation(item, decision);
            return;
        }

        // Retrocompatibilidad con handlers legados de empresa
        if (item.category === "company_invitation") {
            if (decision === "accept") {
                onAcceptInvitation?.(item.companyId);
            } else {
                onRejectInvitation?.(item.companyId);
            }
        }
    };

    const handleNavigateAction = (e, item, fallbackUrl = null) => {
        e.stopPropagation();

        const targetUrl = item.actionUrl || fallbackUrl;
        if (!targetUrl) return;

        // Si es una notificación informativa / admin no leída, la marcamos como leída al redirigir
        if (!item.isRead && item.category !== "complete_profile") {
            onMarkAsRead?.(item.id);
        }

        // Soporta tanto rutas internas (/profile, /expenses) como enlaces externos (https://...)
        if (/^https?:\/\//i.test(targetUrl)) {
            window.open(targetUrl, "_blank", "noopener,noreferrer");
        } else {
            navigate(targetUrl);
        }
    };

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
                                const categoryMeta = INVITATION_CATEGORY_META[item.category] || null;
                                const isActionableCategory = Boolean(categoryMeta);
                                const isPendingInvite = isActionableCategory && item.status === "pending";
                                const isCompleteProfilePending = item.category === "complete_profile" && item.status === "pending";

                                // Notificación genérica / manual de administrador con botón de redirección
                                const hasGenericAction = !isActionableCategory && item.category !== "complete_profile" && Boolean(item.actionUrl);

                                const targetKey = categoryMeta?.getTargetKey(item) ?? null;
                                const isCurrentLoading = isResponding && ((respondingTargetKey && respondingTargetKey === targetKey) || (item.category === "company_invitation" && Number(respondingCompanyId) === Number(item.companyId)));

                                return (
                                    <div
                                        key={item.id}
                                        className={`list-group-item ${!item.isRead ? categoryMeta?.unreadBgClass || "bg-primary-lt" : ""}`}
                                        onClick={() => {
                                            if (!item.isRead && !isPendingInvite && !isCompleteProfilePending) {
                                                onMarkAsRead?.(item.id);
                                            }
                                        }}
                                        style={{
                                            cursor: !item.isRead && !isPendingInvite && !isCompleteProfilePending ? "pointer" : "default",
                                        }}
                                    >
                                        <div className="d-flex justify-content-between align-items-start gap-2">
                                            <div className="fw-semibold text-dark small">{item.title}</div>
                                            {!item.isRead && <span className={`badge ${categoryMeta?.dotClass || "bg-primary"} badge-dot flex-shrink-0 mt-1`} />}
                                        </div>

                                        <div className="text-muted small mt-1">{item.message}</div>

                                        {/* 1. Invitaciones de empresa / familia */}
                                        {isPendingInvite && (
                                            <div className="d-flex align-items-center gap-2 mt-2">
                                                <button type="button" className={`btn btn-xs ${categoryMeta.acceptBtnClass} d-inline-flex align-items-center gap-1`} disabled={isCurrentLoading} onClick={(e) => handleDecision(e, item, "accept")}>
                                                    <IconCheck size={13} />
                                                    <span>{categoryMeta.acceptLabel}</span>
                                                </button>
                                                <button type="button" className="btn btn-xs btn-outline-secondary d-inline-flex align-items-center gap-1" disabled={isCurrentLoading} onClick={(e) => handleDecision(e, item, "reject")}>
                                                    <IconX size={13} />
                                                    <span>Rechazar</span>
                                                </button>
                                            </div>
                                        )}

                                        {isActionableCategory && item.status && item.status !== "pending" && (
                                            <div className="mt-1">
                                                <span className={`badge ${item.status === "accepted" ? "bg-success-lt text-success" : "bg-secondary-lt text-secondary"}`}>{item.status === "accepted" ? categoryMeta.acceptedLabel : "Rechazada"}</span>
                                            </div>
                                        )}

                                        {/* 2. Completar datos personales */}
                                        {isCompleteProfilePending && (
                                            <div className="mt-2">
                                                <button type="button" className="btn btn-xs btn-primary d-inline-flex align-items-center gap-1" onClick={(e) => handleNavigateAction(e, item, "/profile#personal-details")}>
                                                    <IconUserEdit size={13} />
                                                    <span>{item.actionLabel || "Completar datos"}</span>
                                                </button>
                                            </div>
                                        )}

                                        {/* 3. Notificación genérica / manual de administrador con redirección */}
                                        {hasGenericAction && (
                                            <div className="mt-2">
                                                <button type="button" className="btn btn-xs btn-outline-primary d-inline-flex align-items-center gap-1" onClick={(e) => handleNavigateAction(e, item)}>
                                                    <span>{item.actionLabel || "Ver detalle"}</span>
                                                    <IconArrowRight size={13} />
                                                </button>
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
