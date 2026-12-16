import { IconBuildingSkyscraper, IconCheck, IconUsersGroup, IconX } from "@tabler/icons-react";

export const PendingInvitationsBanner = ({ invitations = [], onRespond, isResponding = false, respondingTargetKey = null }) => {
    if (!invitations.length) return null;

    return (
        <div className="container-fluid pt-3 pb-0">
            <div className="d-flex flex-column gap-2">
                {invitations.map((inv) => {
                    const isFamily = inv.category === "family_invitation";
                    const targetKey = isFamily ? `family-${inv.familyId}` : `company-${inv.companyId}`;
                    const isCurrentLoading = isResponding && respondingTargetKey === targetKey;

                    return (
                        <div key={inv.id} className={`card shadow-sm border-0 border-start border-4 mb-0 ${isFamily ? "border-teal bg-teal-lt" : "border-info bg-info-lt"}`} role="alert">
                            <div className="card-body py-3 px-3 px-md-4">
                                <div className="d-flex flex-column flex-md-row align-items-stretch align-items-md-center justify-content-between gap-3">
                                    {/* Bloque de contenido: ocupa todo el espacio disponible en escritorio */}
                                    <div className="d-flex align-items-start align-items-md-center gap-3 flex-grow-1 min-w-0">
                                        <span className={`avatar text-white flex-shrink-0 shadow-sm ${isFamily ? "bg-teal" : "bg-info"}`}>{isFamily ? <IconUsersGroup size={20} /> : <IconBuildingSkyscraper size={20} />}</span>

                                        <div className="flex-grow-1 min-w-0">
                                            <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                                                <span className="fw-bold text-dark">{isFamily ? `Solicitud de vínculo familiar: ${inv.familyName}` : `Invitación a colaborar en ${inv.companyName}`}</span>
                                                <span className={`badge text-white ${isFamily ? "bg-teal" : "bg-info"}`}>Pendiente</span>
                                            </div>

                                            <div className="text-secondary small">
                                                {isFamily ? (
                                                    <>
                                                        {inv.invitedByName ? `${inv.invitedByName} te` : "Te"} registró en su grupo familiar como <span className="fw-semibold text-dark">{inv.relationshipLabel || "Familiar"}</span>. Autoriza para vincular tu cuenta.
                                                    </>
                                                ) : (
                                                    <>
                                                        {inv.invitedByName ? `${inv.invitedByName} te` : "Te"} invitó a unirte a esta organización con el cargo de <span className="fw-semibold text-dark">{inv.positionName || "Miembro"}</span>. Acepta para habilitar el acceso a sus módulos.
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Bloque de acciones: 100% en móvil, ancho automático alineado a la derecha en escritorio */}
                                    <div className="d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center justify-content-md-end gap-2 flex-shrink-0 col-12 col-md-auto">
                                        <button type="button" className="btn btn-sm btn-outline-secondary bg-white d-inline-flex align-items-center justify-content-center gap-1" disabled={isCurrentLoading} onClick={() => onRespond(inv, "reject")}>
                                            <IconX size={15} />
                                            <span>Rechazar</span>
                                        </button>

                                        <button type="button" className={`btn btn-sm ${isFamily ? "btn-teal" : "btn-primary"} d-inline-flex align-items-center justify-content-center gap-1`} disabled={isCurrentLoading} onClick={() => onRespond(inv, "accept")}>
                                            {isCurrentLoading ? <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" /> : <IconCheck size={15} />}
                                            <span>{isFamily ? "Autorizar vínculo" : "Aceptar invitación"}</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
