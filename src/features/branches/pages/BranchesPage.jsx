import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useDocumentTitle } from "@/shared/hooks/useDocumentTitle";
import { PageHeader } from "@/shared/components/PageHeader";
import { Button } from "@/shared/components/Button";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { SectionLoader } from "@/shared/components/SectionLoader";
import { IconBuildingStore, IconBuildingSkyscraper, IconPlus, IconEdit, IconTrash, IconUsers, IconReceipt, IconMapPin, IconPhone, IconExternalLink } from "@tabler/icons-react";
import { useCompanies } from "@/features/companies";
import { useBranchesManagement } from "../hooks/useBranchesManagement";
import { BranchFormModal } from "../components/BranchFormModal";
import { BranchStaffModal } from "../components/BranchStaffModal";

export const BranchesPage = () => {
    useDocumentTitle("Tiendas y Sucursales");

    const { companies, isLoading: isLoadingCompanies } = useCompanies();
    const [selectedCompanyId, setSelectedCompanyId] = useState(null);

    const [branchModal, setBranchModal] = useState({ open: false, data: null });
    const [staffModalBranchId, setStaffModalBranchId] = useState(null);
    const [confirmDelete, setConfirmDelete] = useState(null);

    useEffect(() => {
        if (!selectedCompanyId && companies.length > 0) {
            setSelectedCompanyId(companies[0].id);
        } else if (selectedCompanyId && companies.length > 0 && !companies.some((c) => c.id === selectedCompanyId)) {
            setSelectedCompanyId(companies[0].id);
        } else if (companies.length === 0) {
            setSelectedCompanyId(null);
        }
    }, [companies, selectedCompanyId]);

    const { company, branches, stores, activeCompanyMembers, permissions, isLoading, isSaving, isDeleting, isManagingStaff, createBranch, updateBranch, deleteBranch, assignStaff, removeStaff } = useBranchesManagement(selectedCompanyId);

    const activeStaffModalBranch = useMemo(() => branches.find((b) => Number(b.id) === Number(staffModalBranchId)) ?? null, [branches, staffModalBranchId]);

    const handleSaveBranch = async (formData) => {
        if (branchModal.data?.id) {
            await updateBranch(branchModal.data.id, formData);
        } else {
            await createBranch(formData);
        }
    };

    const handleConfirmDelete = async () => {
        if (!confirmDelete?.id) return;
        await deleteBranch(confirmDelete.id);
        setConfirmDelete(null);
    };

    if (isLoadingCompanies) {
        return <SectionLoader message="Cargando empresas y sucursales..." />;
    }

    return (
        <div className="container-fluid py-3">
            <PageHeader
                title="Tiendas y Sucursales"
                subtitle="Administra la Casa Matriz, sedes operativas y equipos asignados por sucursal"
                className="mb-4"
                actions={
                    companies.length > 0 && (
                        <div className="d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center gap-2 w-100 w-md-auto">
                            {companies.length > 1 && (
                                <select className="form-select" value={selectedCompanyId || ""} onChange={(e) => setSelectedCompanyId(Number(e.target.value))} aria-label="Seleccionar empresa">
                                    {companies.map((c) => (
                                        <option key={c.id} value={c.id}>
                                            {c.name}
                                        </option>
                                    ))}
                                </select>
                            )}

                            {permissions.canCreate && (
                                <Button variant="primary" onClick={() => setBranchModal({ open: true, data: null })} className="d-inline-flex align-items-center justify-content-center gap-1 text-nowrap">
                                    <IconPlus size={16} />
                                    <span>Nueva Sucursal</span>
                                </Button>
                            )}
                        </div>
                    )
                }
            />

            {companies.length === 0 ? (
                <div className="card border-0 shadow-sm">
                    <div className="card-body text-center py-5">
                        <IconBuildingSkyscraper size={44} className="text-muted mb-3" />
                        <h3 className="mb-1">Primero crea una empresa</h3>
                        <p className="text-muted mb-3">
                            Al crear una empresa se genera automáticamente su tienda base y su <strong>Casa Matriz</strong>.
                        </p>
                        <Link to="/companies" className="btn btn-primary">
                            Ir a Empresas
                        </Link>
                    </div>
                </div>
            ) : isLoading ? (
                <SectionLoader message="Cargando sucursales de la empresa..." />
            ) : (
                <>
                    {/* Resumen de Empresa y Tienda Base */}
                    {company && (
                        <div className="card border-0 shadow-sm mb-4">
                            <div className="card-body d-flex flex-wrap align-items-center justify-content-between gap-3">
                                <div className="d-flex align-items-center gap-3">
                                    <span className="avatar avatar-md bg-primary-lt text-primary">
                                        <IconBuildingStore size={24} />
                                    </span>
                                    <div>
                                        <div className="fw-bold fs-3">{company.name}</div>
                                        <div className="text-muted small">
                                            {company.legalName || company.identifier || company.country} · <strong>{branches.length}</strong> {branches.length === 1 ? "sucursal activa" : "sucursales registradas"}
                                        </div>
                                    </div>
                                </div>

                                <div className="d-flex flex-wrap gap-2">
                                    <span className="badge bg-azure-lt">Moneda: {company.currency}</span>
                                    <span className="badge bg-green-lt">Equipo empresa: {activeCompanyMembers.length} activos</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Grid de Sucursales (Casa Matriz primero) */}
                    <div className="row g-4">
                        {branches.map((branch) => (
                            <div key={branch.id} className="col-12 col-md-6 col-xl-4">
                                <div className={`card h-100 shadow-sm ${branch.isMain ? "border-primary" : "border-0"}`}>
                                    {branch.isMain && <div className="card-status-top bg-primary" />}

                                    <div className="card-body d-flex flex-column">
                                        <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                                            <div>
                                                <div className="d-flex align-items-center gap-2 flex-wrap mb-1">
                                                    {branch.code && <span className="badge bg-secondary-lt font-monospace">{branch.code}</span>}
                                                    {branch.isMain && <span className="badge bg-primary text-white">Casa Matriz</span>}
                                                    {!branch.status && <span className="badge bg-danger-lt">Inactiva</span>}
                                                </div>
                                                <h3 className="card-title mb-0">{branch.name}</h3>
                                            </div>

                                            <div className="btn-list flex-nowrap">
                                                {permissions.canUpdate && (
                                                    <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => setBranchModal({ open: true, data: branch })} title="Editar sucursal">
                                                        <IconEdit size={15} />
                                                    </button>
                                                )}

                                                {permissions.canDelete && !branch.isMain && (
                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-danger"
                                                        onClick={() =>
                                                            setConfirmDelete({
                                                                id: branch.id,
                                                                name: branch.name,
                                                            })
                                                        }
                                                        title="Eliminar sucursal"
                                                    >
                                                        <IconTrash size={15} />
                                                    </button>
                                                )}
                                            </div>
                                        </div>

                                        {branch.description && <p className="text-muted small mb-3">{branch.description}</p>}

                                        <div className="d-flex flex-column gap-1 text-muted small mb-3">
                                            {(branch.address || branch.city) && (
                                                <div className="d-flex align-items-center gap-2">
                                                    <IconMapPin size={15} className="flex-shrink-0" />
                                                    <span className="text-truncate">{[branch.address, branch.city].filter(Boolean).join(", ")}</span>
                                                    {branch.maps && (
                                                        <a href={branch.maps} target="_blank" rel="noreferrer" className="text-primary ms-auto" title="Ver en Google Maps">
                                                            <IconExternalLink size={14} />
                                                        </a>
                                                    )}
                                                </div>
                                            )}

                                            {branch.phone && (
                                                <div className="d-flex align-items-center gap-2">
                                                    <IconPhone size={15} className="flex-shrink-0" />
                                                    <span>{branch.phone}</span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Métricas operativas de la sucursal */}
                                        <div className="mt-auto pt-3 border-top d-flex align-items-center justify-content-between gap-2">
                                            <div className="d-flex align-items-center gap-3 small">
                                                <span className="d-inline-flex align-items-center gap-1 text-dark fw-medium" title="Personal asignado">
                                                    <IconUsers size={16} className="text-primary" />
                                                    <span>{branch.staffCount} personal</span>
                                                </span>

                                                <span className="d-inline-flex align-items-center gap-1 text-muted" title="Gastos registrados en esta sucursal">
                                                    <IconReceipt size={16} />
                                                    <span>{branch.expensesCount} gastos</span>
                                                </span>
                                            </div>

                                            {permissions.canManageStaff && (
                                                <Button type="button" variant="outline-primary" size="sm" onClick={() => setStaffModalBranchId(branch.id)}>
                                                    Gestionar Equipo
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {/* Modal Crear / Editar Sucursal */}
            <BranchFormModal isOpen={branchModal.open} onClose={() => setBranchModal({ open: false, data: null })} initialData={branchModal.data} stores={stores} onSubmit={handleSaveBranch} isSaving={isSaving} />

            {/* Modal Personal por Sucursal */}
            <BranchStaffModal isOpen={Boolean(activeStaffModalBranch)} onClose={() => setStaffModalBranchId(null)} branch={activeStaffModalBranch} companyMembers={activeCompanyMembers} ownerId={company?.ownerId} onAssignStaff={assignStaff} onRemoveStaff={removeStaff} isProcessing={isManagingStaff} />

            {/* Confirmación de Eliminación */}
            <ConfirmDialog isOpen={Boolean(confirmDelete)} title="Eliminar sucursal" message={`¿Estás seguro de eliminar la sucursal "${confirmDelete?.name}"? Solo es posible si no tiene gastos asociados.`} variant="danger" confirmLabel="Eliminar" loading={isDeleting} onConfirm={handleConfirmDelete} onCancel={() => setConfirmDelete(null)} />
        </div>
    );
};
