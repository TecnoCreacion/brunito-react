import { useEffect, useState } from "react";
import { useDocumentTitle } from "@/shared/hooks/useDocumentTitle";
import { useAuth } from "@/shared/contexts/AuthContext";
import { PageHeader } from "@/shared/components/PageHeader";
import { Button } from "@/shared/components/Button";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { SectionLoader } from "@/shared/components/SectionLoader";
import { IconPlus, IconEdit, IconTrash, IconUsers, IconUserPlus, IconSend, IconBinaryTree2, IconListDetails, IconShieldCheck, IconClock, IconLinkOff, IconHeart } from "@tabler/icons-react";
import { useFamiliesManagement } from "../hooks/useFamiliesManagement";
import { RELATIONSHIP_LABELS } from "../constants/familyConstants";
import { FamilyFormModal } from "../components/FamilyFormModal";
import { FamilyMemberFormModal } from "../components/FamilyMemberFormModal";
import { FamilyGenealogyLinkModal } from "../components/FamilyGenealogyLinkModal";
import { FamilyGenealogyTree } from "../components/FamilyGenealogyTree";

const STATUS_BADGES = {
    accepted: { label: "Vinculado", className: "bg-success-lt", icon: IconShieldCheck },
    pending: { label: "Pendiente", className: "bg-warning-lt", icon: IconClock },
    rejected: { label: "Rechazado", className: "bg-danger-lt", icon: IconLinkOff },
    unlinked: { label: "Sin cuenta", className: "bg-secondary-lt", icon: IconLinkOff },
};

export const FamiliesPage = () => {
    useDocumentTitle("Familias y Árbol Genealógico");

    const { user } = useAuth();
    const [selectedFamilyId, setSelectedFamilyId] = useState(null);
    const [activeView, setActiveView] = useState("members"); // 'members' | 'tree'

    const [familyModal, setFamilyModal] = useState({ open: false, data: null });
    const [memberModal, setMemberModal] = useState({ open: false, data: null });
    const [linkModalOpen, setLinkModalOpen] = useState(false);
    const [confirmState, setConfirmState] = useState(null);

    const { families, activeFamily, isLoadingFamilies, isLoadingDetail, createFamily, updateFamily, deleteFamily, isSavingFamily, isDeletingFamily, addMember, updateMember, removeMember, resendInvitation, isSavingMember, isRemovingMember, isResending, createUnion, deleteUnion, createFiliation, deleteFiliation, isSavingGenealogy } = useFamiliesManagement(selectedFamilyId);

    useEffect(() => {
        if (!selectedFamilyId && families.length > 0) {
            setSelectedFamilyId(families[0].id);
        } else if (selectedFamilyId && families.length > 0 && !families.some((f) => Number(f.id) === Number(selectedFamilyId))) {
            setSelectedFamilyId(families[0].id);
        } else if (families.length === 0) {
            setSelectedFamilyId(null);
        }
    }, [families, selectedFamilyId]);

    const currentUserId = Number(user?.id ?? user?.data?.id ?? 0);
    const members = activeFamily?.members ?? [];
    const unions = activeFamily?.unions ?? [];
    const filiations = activeFamily?.filiations ?? [];

    const familyOwnerId = Number(activeFamily?.userId ?? activeFamily?.user_id ?? activeFamily?.owner?.id ?? members.find((m) => m.relationship === "head")?.userId ?? 0);

    const isOwner = Boolean(activeFamily && currentUserId > 0 && familyOwnerId === currentUserId);
    const memberMap = Object.fromEntries(members.map((m) => [Number(m.id), m]));

    const handleSaveFamily = async (formData) => {
        if (familyModal.data?.id) {
            await updateFamily(familyModal.data.id, formData);
        } else {
            const created = await createFamily(formData);
            if (created?.id) setSelectedFamilyId(created.id);
        }
    };

    const handleSaveMember = async (formData) => {
        if (memberModal.data?.id) {
            await updateMember(memberModal.data.id, formData);
        } else {
            await addMember(formData);
        }
    };

    const handleConfirmDelete = async () => {
        if (!confirmState) return;
        const { type, id } = confirmState;

        if (type === "family") await deleteFamily(id);
        if (type === "member") await removeMember(id);
        if (type === "union") await deleteUnion(id);
        if (type === "filiation") await deleteFiliation(id);

        setConfirmState(null);
    };

    if (isLoadingFamilies) {
        return <SectionLoader message="Cargando grupos familiares..." />;
    }

    return (
        <div className="container-fluid py-4">
            {/* Cabecera Principal */}
            <PageHeader
                title="Familias y Árbol Genealógico"
                subtitle="Gestiona tu núcleo familiar, vincula cuentas BrunOS y construye el árbol genealógico"
                className="mb-3"
                actions={
                    <div className="d-flex flex-column flex-md-row align-items-stretch align-items-md-center justify-content-md-end gap-2 w-100">
                        <Button variant="teal" onClick={() => setFamilyModal({ open: true, data: null })} className="d-inline-flex align-items-center justify-content-center gap-1 w-100">
                            <IconPlus size={16} />
                            <span>Nueva Familia</span>
                        </Button>
                    </div>
                }
            />

            {families.length === 0 ? (
                <div className="card border-0 shadow-sm">
                    <div className="card-body text-center py-5">
                        <IconUsers size={42} className="text-muted mb-3" />
                        <h3 className="mb-1">Aún no tienes grupos familiares</h3>
                        <p className="text-muted mb-3">Crea tu primer grupo familiar para registrar integrantes y armar su árbol genealógico.</p>
                        <Button variant="teal" onClick={() => setFamilyModal({ open: true, data: null })}>
                            Crear mi primera familia
                        </Button>
                    </div>
                </div>
            ) : (
                <div className="row g-4">
                    {/* Columna Izquierda: Lista de Familias */}
                    <div className="col-12 col-lg-3">
                        <div className="card border-0 shadow-sm">
                            <div className="card-header">
                                <h3 className="card-title mb-0">Mis Familias ({families.length})</h3>
                            </div>
                            <div className="list-group list-group-flush">
                                {families.map((fam) => {
                                    const isSelected = Number(fam.id) === Number(selectedFamilyId);
                                    return (
                                        <button key={fam.id} type="button" onClick={() => setSelectedFamilyId(fam.id)} className={`list-group-item list-group-item-action d-flex align-items-center justify-content-between ${isSelected ? "active bg-white border-teal" : ""}`}>
                                            <div className="text-start min-w-0">
                                                <div className="fw-semibold text-truncate">{fam.name}</div>
                                                <div className={`small text-truncate ${isSelected ? "text-white-50" : "text-muted"}`}>{fam.description || "Grupo familiar"}</div>
                                            </div>
                                            <span className={`badge ${isSelected ? "bg-white text-teal" : "bg-teal-lt"}`}>{fam.members?.length ?? 0}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Columna Derecha: Detalle, Tabla o Árbol Genealógico */}
                    <div className="col-12 col-lg-9">
                        {isLoadingDetail || !activeFamily ? (
                            <SectionLoader message="Cargando grupo familiar..." />
                        ) : (
                            <div className="card border-0 shadow-sm">
                                {/* Cabecera de la Familia Activa */}
                                <div className="card-header d-flex flex-wrap align-items-center justify-content-between gap-2">
                                    <div>
                                        <h3 className="card-title mb-0">{activeFamily.name}</h3>
                                        <div className="text-muted small">
                                            {activeFamily.description || "Sin descripción"} · <strong>{members.length} integrantes</strong>
                                        </div>
                                    </div>

                                    {isOwner && (
                                        <div className="d-flex align-items-center gap-2">
                                            <Button variant="outline-secondary" size="sm" onClick={() => setFamilyModal({ open: true, data: activeFamily })} className="d-inline-flex align-items-center gap-1">
                                                <IconEdit size={15} />
                                                <span>Editar</span>
                                            </Button>
                                            <Button
                                                variant="outline-danger"
                                                size="sm"
                                                onClick={() =>
                                                    setConfirmState({
                                                        type: "family",
                                                        id: activeFamily.id,
                                                        title: "Eliminar familia",
                                                        message: `¿Estás seguro de eliminar el grupo "${activeFamily.name}"?`,
                                                    })
                                                }
                                                className="d-inline-flex align-items-center gap-1"
                                            >
                                                <IconTrash size={15} />
                                                <span>Eliminar</span>
                                            </Button>
                                        </div>
                                    )}
                                </div>

                                {/* Tabs: Lista vs Árbol Genealógico */}
                                <div className="card-header border-bottom-0 pb-0">
                                    <ul className="nav nav-tabs card-header-tabs">
                                        <li className="nav-item">
                                            <button type="button" className={`nav-link d-inline-flex align-items-center gap-1 ${activeView === "members" ? "active" : ""}`} onClick={() => setActiveView("members")}>
                                                <IconListDetails size={16} />
                                                <span>Integrantes ({members.length})</span>
                                            </button>
                                        </li>
                                        <li className="nav-item">
                                            <button type="button" className={`nav-link d-inline-flex align-items-center gap-1 ${activeView === "tree" ? "active" : ""}`} onClick={() => setActiveView("tree")}>
                                                <IconBinaryTree2 size={16} />
                                                <span>Árbol Genealógico</span>
                                            </button>
                                        </li>
                                    </ul>
                                </div>

                                <div className="card-body">
                                    {/* VISTA 1: TABLA DE INTEGRANTES */}
                                    {activeView === "members" && (
                                        <div>
                                            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                                                <span className="text-muted small">Personas registradas en este grupo familiar</span>

                                                {isOwner && (
                                                    <div className="d-flex gap-2">
                                                        {members.length >= 2 && (
                                                            <Button variant="outline-teal" size="sm" onClick={() => setLinkModalOpen(true)} className="d-inline-flex align-items-center gap-1">
                                                                <IconHeart size={15} />
                                                                <span>Vincular Pareja / Hijo</span>
                                                            </Button>
                                                        )}

                                                        <Button variant="teal" size="sm" onClick={() => setMemberModal({ open: true, data: null })} className="d-inline-flex align-items-center gap-1">
                                                            <IconUserPlus size={15} />
                                                            <span>Agregar Integrante</span>
                                                        </Button>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="table-responsive">
                                                <table className="table table-vcenter card-table">
                                                    <thead>
                                                        <tr>
                                                            <th>Integrante</th>
                                                            <th>Parentesco Base</th>
                                                            <th>RUT / DNI</th>
                                                            <th>Estado Cuenta</th>
                                                            {isOwner && <th className="text-end">Acciones</th>}
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {members.map((member) => {
                                                            const isHead = member.relationship === "head" || (familyOwnerId > 0 && Number(member.userId ?? member.user_id) === familyOwnerId);
                                                            const statusCfg = STATUS_BADGES[member.invitationStatus] || STATUS_BADGES.unlinked;
                                                            const StatusIcon = statusCfg.icon;

                                                            return (
                                                                <tr key={member.id}>
                                                                    <td>
                                                                        <div className="fw-medium">{member.name}</div>
                                                                        <div className="text-muted small">{member.email || "Sin correo"}</div>
                                                                    </td>
                                                                    <td>
                                                                        <span className="badge bg-blue-lt">{RELATIONSHIP_LABELS[member.relationship] || "Familiar"}</span>
                                                                    </td>
                                                                    <td className="font-monospace small">{member.identifier || "—"}</td>
                                                                    <td>
                                                                        <span className={`badge ${statusCfg.className} d-inline-flex align-items-center gap-1`}>
                                                                            <StatusIcon size={12} />
                                                                            <span>{statusCfg.label}</span>
                                                                        </span>
                                                                    </td>
                                                                    {isOwner && (
                                                                        <td className="text-end">
                                                                            {!isHead && (
                                                                                <div className="btn-list justify-content-end flex-nowrap">
                                                                                    {member.invitationStatus !== "accepted" && (
                                                                                        <button type="button" className="btn btn-sm btn-outline-teal" disabled={isResending} onClick={() => resendInvitation(member.id)} title="Reenviar invitación">
                                                                                            <IconSend size={14} />
                                                                                        </button>
                                                                                    )}
                                                                                    <button
                                                                                        type="button"
                                                                                        className="btn btn-sm btn-outline-secondary"
                                                                                        onClick={() =>
                                                                                            setMemberModal({
                                                                                                open: true,
                                                                                                data: member,
                                                                                            })
                                                                                        }
                                                                                        title="Editar integrante"
                                                                                    >
                                                                                        <IconEdit size={14} />
                                                                                    </button>
                                                                                    <button
                                                                                        type="button"
                                                                                        className="btn btn-sm btn-outline-danger"
                                                                                        onClick={() =>
                                                                                            setConfirmState({
                                                                                                type: "member",
                                                                                                id: member.id,
                                                                                                title: "Eliminar integrante",
                                                                                                message: `¿Quitar a ${member.name} de la familia?`,
                                                                                            })
                                                                                        }
                                                                                        title="Eliminar integrante"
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

                                    {/* VISTA 2: ÁRBOL GENEALÓGICO INTERACTIVO */}
                                    {activeView === "tree" && (
                                        <div>
                                            <FamilyGenealogyTree members={members} unions={unions} filiations={filiations} isOwner={isOwner} onOpenLinkModal={() => setLinkModalOpen(true)} />

                                            {/* Resumen de vínculos registrados para eliminar si es necesario */}
                                            {isOwner && (unions.length > 0 || filiations.length > 0) && (
                                                <div className="row g-3 mt-3">
                                                    {unions.length > 0 && (
                                                        <div className="col-12 col-md-6">
                                                            <div className="card border shadow-none mb-0">
                                                                <div className="card-header py-2">
                                                                    <h4 className="card-title small mb-0">Uniones / Parejas ({unions.length})</h4>
                                                                </div>
                                                                <div className="list-group list-group-flush">
                                                                    {unions.map((u) => {
                                                                        const a = memberMap[Number(u.partner_a_id ?? u.partnerAId)]?.name || "?";
                                                                        const b = memberMap[Number(u.partner_b_id ?? u.partnerBId)]?.name || "?";
                                                                        return (
                                                                            <div key={u.id} className="list-group-item py-2 d-flex align-items-center justify-content-between small">
                                                                                <span>
                                                                                    {a} & {b}
                                                                                </span>
                                                                                <button
                                                                                    type="button"
                                                                                    className="btn btn-sm btn-ghost-danger p-1"
                                                                                    onClick={() =>
                                                                                        setConfirmState({
                                                                                            type: "union",
                                                                                            id: u.id,
                                                                                            title: "Eliminar pareja",
                                                                                            message: `¿Eliminar la unión entre ${a} y ${b}?`,
                                                                                        })
                                                                                    }
                                                                                >
                                                                                    <IconTrash size={14} />
                                                                                </button>
                                                                            </div>
                                                                        );
                                                                    })}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}

                                                    {filiations.length > 0 && (
                                                        <div className="col-12 col-md-6">
                                                            <div className="card border shadow-none mb-0">
                                                                <div className="card-header py-2">
                                                                    <h4 className="card-title small mb-0">Filiaciones Padre/Madre → Hijo ({filiations.length})</h4>
                                                                </div>
                                                                <div className="list-group list-group-flush">
                                                                    {filiations.map((f) => {
                                                                        const parent = memberMap[Number(f.parent_member_id ?? f.parentMemberId)]?.name || "?";
                                                                        const child = memberMap[Number(f.child_member_id ?? f.childMemberId)]?.name || "?";
                                                                        return (
                                                                            <div key={f.id} className="list-group-item py-2 d-flex align-items-center justify-content-between small">
                                                                                <span>
                                                                                    {parent} → <strong>{child}</strong>
                                                                                </span>
                                                                                <button
                                                                                    type="button"
                                                                                    className="btn btn-sm btn-ghost-danger p-1"
                                                                                    onClick={() =>
                                                                                        setConfirmState({
                                                                                            type: "filiation",
                                                                                            id: f.id,
                                                                                            title: "Eliminar filiación",
                                                                                            message: `¿Eliminar el vínculo entre ${parent} y ${child}?`,
                                                                                        })
                                                                                    }
                                                                                >
                                                                                    <IconTrash size={14} />
                                                                                </button>
                                                                            </div>
                                                                        );
                                                                    })}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Modales */}
            <FamilyFormModal isOpen={familyModal.open} onClose={() => setFamilyModal({ open: false, data: null })} initialData={familyModal.data} onSubmit={handleSaveFamily} isSaving={isSavingFamily} />

            <FamilyMemberFormModal isOpen={memberModal.open} onClose={() => setMemberModal({ open: false, data: null })} initialData={memberModal.data} onSubmit={handleSaveMember} isSaving={isSavingMember} />

            <FamilyGenealogyLinkModal isOpen={linkModalOpen} onClose={() => setLinkModalOpen(false)} members={members} unions={unions} onCreateUnion={createUnion} onCreateFiliation={createFiliation} isSaving={isSavingGenealogy} />

            <ConfirmDialog isOpen={Boolean(confirmState)} title={confirmState?.title || "Confirmar acción"} message={confirmState?.message || ""} variant="danger" confirmLabel="Eliminar" loading={isDeletingFamily || isRemovingMember || isSavingGenealogy} onConfirm={handleConfirmDelete} onCancel={() => setConfirmState(null)} />
        </div>
    );
};
