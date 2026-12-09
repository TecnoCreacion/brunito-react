import { useEffect, useMemo, useState } from "react";
import { useDocumentTitle } from "@/shared/hooks/useDocumentTitle";
import { PageHeader } from "@/shared/components/PageHeader";
import { Button } from "@/shared/components/Button";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { SectionLoader } from "@/shared/components/SectionLoader";
import { IconBuilding, IconEdit, IconPlus, IconTrash, IconUserCheck, IconUsers } from "@tabler/icons-react";
import { useCompanies } from "@/features/companies";
import { useEmployeesManagement } from "../hooks/useEmployeesManagement";
import { EMPLOYEE_STATUS_OPTIONS } from "../constants/employeeConstants";
import { EmployeeFormModal } from "../components/EmployeeFormModal";

const formatClp = (amount) => new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(amount || 0);

export const EmployeesPage = () => {
    useDocumentTitle("Personal y Contratos");

    const { companies, isLoading: isLoadingCompanies } = useCompanies();
    const [selectedCompanyId, setSelectedCompanyId] = useState(null);
    const [statusFilter, setStatusFilter] = useState("");
    const [branchFilter, setBranchFilter] = useState("");
    const [searchTerm, setSearchTerm] = useState("");

    const [modalState, setModalState] = useState({ open: false, data: null });
    const [confirmDelete, setConfirmDelete] = useState(null);

    useEffect(() => {
        if (!selectedCompanyId && companies.length > 0) {
            setSelectedCompanyId(companies[0].id);
        } else if (selectedCompanyId && companies.length > 0 && !companies.some((c) => c.id === selectedCompanyId)) {
            setSelectedCompanyId(companies[0].id);
        }
    }, [companies, selectedCompanyId]);

    const { employees, branches, positions, activeCompanyUsers, permissions, isLoading, isSaving, isDeleting, createEmployee, updateEmployee, deleteEmployee } = useEmployeesManagement(selectedCompanyId, {
        ...(statusFilter ? { status: statusFilter } : {}),
        ...(branchFilter ? { branch_id: branchFilter } : {}),
    });

    const filteredEmployees = useMemo(() => {
        const term = searchTerm.trim().toLowerCase();
        if (!term) return employees;
        return employees.filter((emp) => emp.fullName.toLowerCase().includes(term) || emp.rut.toLowerCase().includes(term) || (emp.position?.name ?? "").toLowerCase().includes(term));
    }, [employees, searchTerm]);

    const handleSave = async (formData) => {
        if (modalState.data?.id) {
            await updateEmployee(modalState.data.id, formData);
        } else {
            await createEmployee(formData);
        }
    };

    const handleConfirmDelete = async () => {
        if (!confirmDelete) return;
        await deleteEmployee(confirmDelete.id);
        setConfirmDelete(null);
    };

    if (isLoadingCompanies) {
        return <SectionLoader message="Cargando empresas..." />;
    }

    if (companies.length === 0) {
        return (
            <div className="container-fluid">
                <div className="card border-0 shadow-sm">
                    <div className="card-body text-center py-5">
                        <IconBuilding size={42} className="text-muted mb-3" />
                        <h3 className="mb-1">Aún no tienes empresas registradas</h3>
                        <p className="text-muted mb-0">
                            Crea una empresa en el módulo <strong>Empresas</strong> para gestionar personal y contratos.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container-fluid">
            <PageHeader
                title="Personal y Contratos"
                subtitle="Ficha laboral, inicio de período, previsión chilena y sueldos base por empresa"
                actions={
                    permissions.canManage && (
                        <Button variant="primary" onClick={() => setModalState({ open: true, data: null })} className="d-inline-flex align-items-center justify-content-center gap-1 w-100 w-md-auto">
                            <IconPlus size={16} />
                            <span>Nuevo Trabajador</span>
                        </Button>
                    )
                }
            />

            {/* Filtros */}
            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                    <div className="row g-3 align-items-end">
                        <div className="col-12 col-md-3">
                            <label className="form-label small text-muted mb-1">Empresa</label>
                            <select
                                className="form-select"
                                value={selectedCompanyId || ""}
                                onChange={(e) => {
                                    setSelectedCompanyId(Number(e.target.value));
                                    setBranchFilter("");
                                }}
                            >
                                {companies.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-12 col-md-3">
                            <label className="form-label small text-muted mb-1">Sucursal</label>
                            <select className="form-select" value={branchFilter} onChange={(e) => setBranchFilter(e.target.value)}>
                                <option value="">Todas las sucursales</option>
                                {branches.map((b) => (
                                    <option key={b.id} value={b.id}>
                                        {b.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-12 col-md-2">
                            <label className="form-label small text-muted mb-1">Estado</label>
                            <select className="form-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                                <option value="">Todos</option>
                                {EMPLOYEE_STATUS_OPTIONS.map((s) => (
                                    <option key={s.value} value={s.value}>
                                        {s.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-12 col-md-4">
                            <label className="form-label small text-muted mb-1">Buscar trabajador</label>
                            <input type="search" className="form-control" placeholder="Nombre, RUT o cargo..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabla de Personal */}
            <div className="card border-0 shadow-sm">
                <div className="card-header">
                    <div className="d-flex align-items-center gap-2">
                        <IconUsers size={18} className="text-primary" />
                        <h3 className="card-title mb-0">Dotación ({filteredEmployees.length})</h3>
                    </div>
                </div>

                {isLoading ? (
                    <div className="card-body">
                        <SectionLoader message="Cargando personal de la empresa..." />
                    </div>
                ) : filteredEmployees.length === 0 ? (
                    <div className="card-body text-center py-5 text-muted">No hay trabajadores registrados con los filtros seleccionados.</div>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-vcenter table-hover card-table">
                            <thead>
                                <tr>
                                    <th>Trabajador / RUT</th>
                                    <th>Cargo y Sucursal</th>
                                    <th>Inicio Período</th>
                                    <th>Previsión / Salud</th>
                                    <th className="text-end">Sueldo Base</th>
                                    <th>Estado</th>
                                    {permissions.canManage && <th className="text-end">Acciones</th>}
                                </tr>
                            </thead>
                            <tbody>
                                {filteredEmployees.map((emp) => {
                                    const statusInfo = EMPLOYEE_STATUS_OPTIONS.find((s) => s.value === emp.status) || EMPLOYEE_STATUS_OPTIONS[0];

                                    return (
                                        <tr key={emp.id}>
                                            <td>
                                                <div className="fw-semibold d-flex align-items-center gap-1">
                                                    <span>{emp.fullName}</span>
                                                    {emp.userId && (
                                                        <span className="badge bg-azure-lt text-azure" title="Vinculado a usuario BrunOS">
                                                            <IconUserCheck size={12} />
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="text-muted small">{emp.rut}</div>
                                            </td>

                                            <td>
                                                <div>{emp.position?.name || "Sin cargo"}</div>
                                                <div className="text-muted small">{emp.branch?.name || "Casa Matriz"}</div>
                                            </td>

                                            <td>
                                                <div className="fw-medium">{emp.hireDate}</div>
                                                <div className="text-muted small">{emp.weeklyHours} hrs/sem</div>
                                            </td>

                                            <td>
                                                <div className="text-uppercase small fw-semibold">AFP {emp.afpCode}</div>
                                                <div className="text-muted small">{emp.healthSystem === "isapre" ? `${emp.isapreName} (${emp.isaprePlanUf} UF)` : "FONASA 7%"}</div>
                                            </td>

                                            <td className="text-end fw-bold">{formatClp(emp.baseSalary)}</td>

                                            <td>
                                                <span className={`badge ${statusInfo.badge}`}>{statusInfo.label}</span>
                                            </td>

                                            {permissions.canManage && (
                                                <td className="text-end">
                                                    <div className="btn-list justify-content-end flex-nowrap">
                                                        <button type="button" className="btn btn-sm btn-outline-secondary" title="Editar ficha laboral" onClick={() => setModalState({ open: true, data: emp })}>
                                                            <IconEdit size={14} />
                                                        </button>
                                                        <button type="button" className="btn btn-sm btn-outline-danger" title="Eliminar trabajador" onClick={() => setConfirmDelete(emp)}>
                                                            <IconTrash size={14} />
                                                        </button>
                                                    </div>
                                                </td>
                                            )}
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <EmployeeFormModal isOpen={modalState.open} onClose={() => setModalState({ open: false, data: null })} initialData={modalState.data} branches={branches} positions={positions} companyUsers={activeCompanyUsers} onSubmit={handleSave} isSaving={isSaving} />

            <ConfirmDialog isOpen={Boolean(confirmDelete)} title="Eliminar trabajador" message={`¿Estás seguro de eliminar a ${confirmDelete?.fullName} (${confirmDelete?.rut})?`} variant="danger" confirmLabel="Eliminar" loading={isDeleting} onConfirm={handleConfirmDelete} onCancel={() => setConfirmDelete(null)} />
        </div>
    );
};
