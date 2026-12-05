import { useEffect, useState } from "react";
import { useDocumentTitle } from "@/shared/hooks/useDocumentTitle";
import { PageHeader } from "@/shared/components/PageHeader";
import { Button } from "@/shared/components/Button";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { SectionLoader } from "@/shared/components/SectionLoader";
import { Avatar } from "@/shared/components/Avatar/Avatar";
import { IconBuilding, IconPlus, IconEdit, IconTrash, IconUsers, IconShieldLock, IconUserPlus, IconClockHour4, IconCircleCheck, IconCircleX, IconCrown } from "@tabler/icons-react";
import { useCompanies } from "../hooks/useCompanies";
import { useCompanyManagement } from "../hooks/useCompanyManagement";
import { CompanyFormModal } from "../components/CompanyFormModal";
import { PositionFormModal } from "../components/PositionFormModal";
import { MemberFormModal } from "../components/MemberFormModal";

export const CompaniesPage = () => {
    useDocumentTitle("Empresas y Cargos");

    const { companies, isLoading: isLoadingCompanies, createCompany, updateCompany, deleteCompany, isCreating, isUpdating, isDeleting } = useCompanies();

    const [selectedCompanyId, setSelectedCompanyId] = useState(null);
    const [activeTab, setActiveTab] = useState("members");

    // Modales y confirmaciones
    const [companyModal, setCompanyModal] = useState({ open: false, data: null });
    const [positionModal, setPositionModal] = useState({ open: false, data: null });
    const [memberModal, setMemberModal] = useState({ open: false, data: null });
    const [confirmState, setConfirmState] = useState(null);

    useEffect(() => {
        if (!selectedCompanyId && companies.length > 0) {
            setSelectedCompanyId(companies[0].id);
        } else if (selectedCompanyId && companies.length > 0 && !companies.some((c) => c.id === selectedCompanyId)) {
            setSelectedCompanyId(companies[0].id);
        } else if (companies.length === 0) {
            setSelectedCompanyId(null);
        }
    }, [companies, selectedCompanyId]);

    const { company, positions, members, permissionsCatalog, capabilities, isLoading: isLoadingDetail, createPosition, updatePosition, deletePosition, isSavingPosition, isDeletingPosition, addMember, updateMember, removeMember, isSavingMember, isRemovingMember } = useCompanyManagement(selectedCompanyId);

    const positionNameById = new Map(positions.map((p) => [p.id, p.name]));
    const pendingMembersCount = members.filter((m) => m.isPending).length;

    const handleSaveCompany = async (formData) => {
        if (companyModal.data?.id) {
            await updateCompany({ id: companyModal.data.id, data: formData });
        } else {
            const created = await createCompany(formData);
            if (created?.id) setSelectedCompanyId(created.id);
        }
    };

    const handleSavePosition = async (formData) => {
        if (positionModal.data?.id) {
            await updatePosition(positionModal.data.id, formData);
        } else {
            await createPosition(formData);
        }
    };

    const handleSaveMember = async (formData) => {
        if (memberModal.data?.id) {
            await updateMember(memberModal.data.id, formData);
        } else {
            await addMember(formData);
        }
    };

    const handleConfirmAction = async () => {
        if (!confirmState) return;
        const { type, id } = confirmState;

        if (type === "company") await deleteCompany(id);
        if (type === "position") await deletePosition(id);
        if (type === "member") await removeMember(id);

        setConfirmState(null);
    };

    const renderMemberStatusBadge = (member) => {
        if (member.isPending) {
            return (
                <span className="badge bg-warning-lt text-warning d-inline-flex align-items-center gap-1">
                    <IconClockHour4 size={13} />
                    <span>Pendiente de aceptar</span>
                </span>
            );
        }

        if (member.isRejected) {
            return (
                <span className="badge bg-secondary-lt text-secondary d-inline-flex align-items-center gap-1">
                    <IconCircleX size={13} />
                    <span>Invitación rechazada</span>
                </span>
            );
        }

        if (member.isActive) {
            return (
                <span className="badge bg-success-lt text-success d-inline-flex align-items-center gap-1">
                    <IconCircleCheck size={13} />
                    <span>Activo</span>
                </span>
            );
        }

        return <span className="badge bg-secondary-lt text-secondary">Inactivo</span>;
    };

    if (isLoadingCompanies) {
        return <SectionLoader message="Cargando empresas..." />;
    }

    return (
        <div className="container-fluid">
            {/* Cabecera Unificada */}
            <PageHeader
                title="Empresas y Organización"
                subtitle="Administra tus organizaciones, cargos personalizados y permisos de equipo"
                actions={
                    <Button variant="primary" onClick={() => setCompanyModal({ open: true, data: null })} className="d-inline-flex align-items-center justify-content-center gap-1">
                        <IconPlus size={16} />
                        <span>Nueva Empresa</span>
                    </Button>
                }
            />

            {companies.length === 0 ? (
                <div className="card border-0 shadow-sm">
                    <div className="card-body text-center py-5">
                        <IconBuilding size={42} className="text-muted mb-3" />
                        <h3 className="mb-1">Aún no tienes empresas registradas</h3>
                        <p className="text-muted mb-3">Crea tu primera empresa para gestionar gastos corporativos, cargos y colaboradores.</p>
                        <Button variant="primary" onClick={() => setCompanyModal({ open: true, data: null })}>
                            Crear mi primera empresa
                        </Button>
                    </div>
                </div>
            ) : (
                <div className="row g-4">
                    {/* Columna Izquierda: Selector de Empresas */}
                    <div className="col-12 col-lg-4">
                        <div className="card border-0 shadow-sm">
                            <div className="card-header">
                                <h3 className="card-title mb-0">Mis Empresas ({companies.length})</h3>
                            </div>
                            <div className="list-group list-group-flush">
                                {companies.map((item) => {
                                    const isSelected = item.id === selectedCompanyId;
                                    return (
                                        <button key={item.id} type="button" onClick={() => setSelectedCompanyId(item.id)} className={`list-group-item list-group-item-action d-flex align-items-center justify-content-between ${isSelected ? "active" : ""}`}>
                                            <div className="text-start min-w-0">
                                                <div className="fw-semibold text-truncate">{item.name}</div>
                                                <div className={`small text-truncate ${isSelected ? "text-white-50" : "text-muted"}`}>
                                                    {item.identifier || item.country} · {item.currency}
                                                </div>
                                            </div>
                                            <span className={`badge ${isSelected ? "bg-white text-primary" : "bg-azure-lt"}`}>{item.usersCount} miembros</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Columna Derecha: Detalle, Miembros y Cargos */}
                    <div className="col-12 col-lg-8">
                        {isLoadingDetail || !company ? (
                            <SectionLoader message="Cargando detalle de la empresa..." />
                        ) : (
                            <div className="card border-0 shadow-sm">
                                <div className="card-header d-flex flex-wrap align-items-center justify-content-between gap-2">
                                    <div>
                                        <h3 className="card-title mb-0">{company.name}</h3>
                                        <div className="text-muted small">
                                            {company.legalName || company.identifier || "Sin razón social"} · Moneda: <strong>{company.currency}</strong>
                                        </div>
                                    </div>

                                    <div className="d-flex align-items-center gap-2">
                                        {capabilities.canUpdateCompany && (
                                            <Button variant="outline-primary" size="sm" onClick={() => setCompanyModal({ open: true, data: company })} className="d-inline-flex align-items-center gap-1">
                                                <IconEdit size={15} />
                                                <span>Editar</span>
                                            </Button>
                                        )}

                                        {capabilities.canDeleteCompany && (
                                            <Button
                                                variant="outline-danger"
                                                size="sm"
                                                onClick={() =>
                                                    setConfirmState({
                                                        type: "company",
                                                        id: company.id,
                                                        title: "Eliminar empresa",
                                                        confirmLabel: "Eliminar empresa",
                                                        message: `¿Estás seguro de eliminar "${company.name}"?`,
                                                    })
                                                }
                                                className="d-inline-flex align-items-center gap-1"
                                            >
                                                <IconTrash size={15} />
                                                <span>Eliminar</span>
                                            </Button>
                                        )}
                                    </div>
                                </div>

                                {/* Tabs de Navegación Interna */}
                                <div className="card-header border-bottom-0 pb-0">
                                    <ul className="nav nav-tabs card-header-tabs">
                                        <li className="nav-item">
                                            <button type="button" className={`nav-link d-inline-flex align-items-center gap-2 ${activeTab === "members" ? "active" : ""}`} onClick={() => setActiveTab("members")}>
                                                <IconUsers size={16} />
                                                <span>Miembros ({members.length})</span>
                                                {pendingMembersCount > 0 && <span className="badge bg-warning text-white">{pendingMembersCount}</span>}
                                            </button>
                                        </li>
                                        <li className="nav-item">
                                            <button type="button" className={`nav-link d-inline-flex align-items-center gap-2 ${activeTab === "positions" ? "active" : ""}`} onClick={() => setActiveTab("positions")}>
                                                <IconShieldLock size={16} />
                                                <span>Cargos y Permisos ({positions.length})</span>
                                            </button>
                                        </li>
                                    </ul>
                                </div>

                                <div className="card-body">
                                    {/* TAB 1: MIEMBROS */}
                                    {activeTab === "members" && (
                                        <div>
                                            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                                                <div className="text-muted small">
                                                    <span>Usuarios vinculados e invitaciones enviadas</span>
                                                    {pendingMembersCount > 0 && (
                                                        <span className="ms-2 text-warning fw-medium">
                                                            ({pendingMembersCount} pendiente{pendingMembersCount > 1 ? "s" : ""} de confirmación)
                                                        </span>
                                                    )}
                                                </div>

                                                {capabilities.canManageMembers && (
                                                    <Button variant="primary" size="sm" onClick={() => setMemberModal({ open: true, data: null })} className="d-inline-flex align-items-center gap-1">
                                                        <IconUserPlus size={15} />
                                                        <span>Invitar Miembro</span>
                                                    </Button>
                                                )}
                                            </div>

                                            <div className="table-responsive">
                                                <table className="table table-vcenter table-hover card-table">
                                                    <thead>
                                                        <tr>
                                                            <th>Colaborador</th>
                                                            <th>Cargo asignado</th>
                                                            <th>Estado de acceso</th>
                                                            {capabilities.canManageMembers && <th className="text-end">Acciones</th>}
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {members.map((member) => {
                                                            const isOwner = Number(member.id) === Number(company.ownerId);
                                                            const positionLabel = positionNameById.get(member.companyPositionId) || (isOwner ? "Propietario" : "Sin cargo");

                                                            return (
                                                                <tr key={member.id} className={member.isPending ? "bg-warning-lt" : ""}>
                                                                    <td>
                                                                        <div className="d-flex align-items-center gap-2">
                                                                            <Avatar name={member.name || member.email} size="sm" />
                                                                            <div className="min-w-0">
                                                                                <div className="fw-medium d-flex align-items-center gap-1 text-truncate">
                                                                                    <span>{member.name}</span>
                                                                                    {isOwner && (
                                                                                        <span className="badge bg-purple-lt text-purple d-inline-flex align-items-center gap-1" title="Propietario principal">
                                                                                            <IconCrown size={12} />
                                                                                            <span>Owner</span>
                                                                                        </span>
                                                                                    )}
                                                                                </div>
                                                                                <div className="text-muted small text-truncate">{member.email}</div>
                                                                            </div>
                                                                        </div>
                                                                    </td>

                                                                    <td>
                                                                        <span className="badge bg-blue-lt text-blue">{positionLabel}</span>
                                                                    </td>

                                                                    <td>
                                                                        <div>{renderMemberStatusBadge(member)}</div>
                                                                        {member.isPending && (
                                                                            <div className="text-muted mt-1" style={{ fontSize: "0.72rem" }}>
                                                                                Sin acceso hasta aceptar
                                                                            </div>
                                                                        )}
                                                                    </td>

                                                                    {capabilities.canManageMembers && (
                                                                        <td className="text-end">
                                                                            {!isOwner && (
                                                                                <div className="btn-list justify-content-end flex-nowrap">
                                                                                    <button
                                                                                        type="button"
                                                                                        className="btn btn-sm btn-outline-secondary"
                                                                                        onClick={() =>
                                                                                            setMemberModal({
                                                                                                open: true,
                                                                                                data: member,
                                                                                            })
                                                                                        }
                                                                                        title={member.isPending ? "Cambiar cargo de la invitación" : "Editar miembro"}
                                                                                    >
                                                                                        <IconEdit size={14} />
                                                                                    </button>

                                                                                    <button
                                                                                        type="button"
                                                                                        className={`btn btn-sm ${member.isPending ? "btn-outline-warning" : "btn-outline-danger"}`}
                                                                                        onClick={() =>
                                                                                            setConfirmState({
                                                                                                type: "member",
                                                                                                id: member.id,
                                                                                                title: member.isPending ? "Cancelar invitación" : "Desvincular miembro",
                                                                                                confirmLabel: member.isPending ? "Cancelar invitación" : "Desvincular",
                                                                                                message: member.isPending ? `¿Cancelar la invitación enviada a ${member.name} (${member.email})?` : `¿Quitar a ${member.name} de ${company.name}?`,
                                                                                            })
                                                                                        }
                                                                                        title={member.isPending ? "Cancelar invitación pendiente" : "Quitar de la empresa"}
                                                                                    >
                                                                                        <IconTrash size={14} />
                                                                                    </button>
                                                                                </div>
                                                                            )}
                                                                        </td>
                                                                    )}
                                                                </tr>
                                                            );
                                                        })}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    )}

                                    {/* TAB 2: CARGOS Y PERMISOS */}
                                    {activeTab === "positions" && (
                                        <div>
                                            <div className="d-flex justify-content-between align-items-center mb-3">
                                                <span className="text-muted small">Define qué puede hacer cada cargo dentro de la empresa</span>
                                                {capabilities.canManagePositions && (
                                                    <Button variant="primary" size="sm" onClick={() => setPositionModal({ open: true, data: null })} className="d-inline-flex align-items-center gap-1">
                                                        <IconPlus size={15} />
                                                        <span>Nuevo Cargo</span>
                                                    </Button>
                                                )}
                                            </div>

                                            <div className="row g-3">
                                                {positions.map((pos) => (
                                                    <div key={pos.id} className="col-12 col-md-6">
                                                        <div className="card border h-100">
                                                            <div className="card-body">
                                                                <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                                                                    <div>
                                                                        <h4 className="mb-0 d-flex align-items-center gap-2">
                                                                            <span>{pos.name}</span>
                                                                            {pos.isSystem && <span className="badge bg-purple-lt">Sistema</span>}
                                                                        </h4>
                                                                        <p className="text-muted small mb-0">{pos.description || "Sin descripción"}</p>
                                                                    </div>

                                                                    {capabilities.canManagePositions && !pos.isSystem && (
                                                                        <div className="btn-list">
                                                                            <button
                                                                                type="button"
                                                                                className="btn btn-sm btn-outline-secondary"
                                                                                onClick={() =>
                                                                                    setPositionModal({
                                                                                        open: true,
                                                                                        data: pos,
                                                                                    })
                                                                                }
                                                                            >
                                                                                <IconEdit size={14} />
                                                                            </button>
                                                                            <button
                                                                                type="button"
                                                                                className="btn btn-sm btn-outline-danger"
                                                                                onClick={() =>
                                                                                    setConfirmState({
                                                                                        type: "position",
                                                                                        id: pos.id,
                                                                                        title: "Eliminar cargo",
                                                                                        confirmLabel: "Eliminar cargo",
                                                                                        message: `¿Eliminar el cargo "${pos.name}"?`,
                                                                                    })
                                                                                }
                                                                            >
                                                                                <IconTrash size={14} />
                                                                            </button>
                                                                        </div>
                                                                    )}
                                                                </div>

                                                                <div className="mt-2 pt-2 border-top">
                                                                    <span className="badge bg-azure-lt">{pos.permissions.length} permisos habilitados</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Modales */}
            <CompanyFormModal isOpen={companyModal.open} onClose={() => setCompanyModal({ open: false, data: null })} initialData={companyModal.data} onSubmit={handleSaveCompany} isSaving={isCreating || isUpdating} />

            <PositionFormModal isOpen={positionModal.open} onClose={() => setPositionModal({ open: false, data: null })} initialData={positionModal.data} permissionsCatalog={permissionsCatalog} onSubmit={handleSavePosition} isSaving={isSavingPosition} />

            <MemberFormModal isOpen={memberModal.open} onClose={() => setMemberModal({ open: false, data: null })} initialData={memberModal.data} positions={positions} onSubmit={handleSaveMember} isSaving={isSavingMember} />

            <ConfirmDialog isOpen={Boolean(confirmState)} title={confirmState?.title || "Confirmar acción"} message={confirmState?.message || ""} variant="danger" confirmLabel={confirmState?.confirmLabel || "Eliminar"} loading={isDeleting || isDeletingPosition || isRemovingMember} onConfirm={handleConfirmAction} onCancel={() => setConfirmState(null)} />
        </div>
    );
};
