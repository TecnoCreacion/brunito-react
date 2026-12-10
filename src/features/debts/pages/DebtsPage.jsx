import { useState } from "react";
import { useDocumentTitle } from "@/shared/hooks/useDocumentTitle";
import { PageHeader } from "@/shared/components/PageHeader";
import { Button } from "@/shared/components/Button";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { SectionLoader } from "@/shared/components/SectionLoader";
import { IconBuilding, IconCalendarEvent, IconCash, IconEdit, IconEye, IconPlus, IconTrash, IconUser } from "@tabler/icons-react";
import { useDebtsDashboard } from "../hooks/useDebtsDashboard";
import { DEBT_STATUS_META } from "../constants/debtConstants";
import { DebtFormModal } from "../components/DebtFormModal";
import { DebtPaymentModal } from "../components/DebtPaymentModal";
import { DebtDetailModal } from "../components/DebtDetailModal";

const formatCurrency = (val, currency = "CLP") =>
    new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency,
        maximumFractionDigits: currency === "CLP" ? 0 : 2,
    }).format(val || 0);

export const DebtsPage = () => {
    useDocumentTitle("Deudas y Cuotas");

    const { companies, hasCompanies, selectedCompanyId, selectedCompany, setSelectedCompanyId, statusFilter, setStatusFilter, permissions, debts, summary, isLoading, isError, simulateDebt, isSimulating, createDebt, updateDebt, deleteDebt, registerPayment, payInstallment, isSaving, isDeleting, isRegisteringPayment } = useDebtsDashboard();

    const [formModal, setFormModal] = useState({ open: false, data: null });
    const [paymentModal, setPaymentModal] = useState({ open: false, debt: null, installment: null });
    const [detailDebtId, setDetailDebtId] = useState(null);
    const [debtIdToDelete, setDebtIdToDelete] = useState(null);

    const activeCurrency = selectedCompany?.currency || "CLP";

    const handleSaveDebt = async (formData) => {
        if (formModal.data?.id) {
            await updateDebt({ id: formModal.data.id, data: formData });
        } else {
            await createDebt(formData);
        }
    };

    const handleQuickPayUpcoming = async (installment) => {
        await payInstallment({
            installmentId: installment.id,
            paymentForm: {
                amount: installment.remainingAmount,
                registerExpense: true,
            },
        });
    };

    const handleConfirmDelete = async () => {
        if (!debtIdToDelete) return;
        await deleteDebt(debtIdToDelete);
        setDebtIdToDelete(null);
    };

    return (
        <div className="container-fluid pb-4">
            <PageHeader
                title="Deudas y Cuotas"
                subtitle={`Control de compromisos financieros ${hasCompanies ? "personales y empresariales" : "personales"}`}
                actions={
                    <div className="d-flex flex-wrap align-items-center gap-2">
                        {hasCompanies && (
                            <div className="btn-group" role="group" aria-label="Contexto de deudas">
                                <button type="button" className={`btn ${selectedCompanyId === null ? "btn-primary" : "btn-outline-primary"} d-inline-flex align-items-center gap-1`} onClick={() => setSelectedCompanyId(null)}>
                                    <IconUser size={16} />
                                    <span>Personal</span>
                                </button>
                                {companies.map((c) => (
                                    <button key={c.id} type="button" className={`btn ${Number(selectedCompanyId) === Number(c.id) ? "btn-teal" : "btn-outline-teal"} d-inline-flex align-items-center gap-1`} onClick={() => setSelectedCompanyId(c.id)}>
                                        <IconBuilding size={16} />
                                        <span>{c.name}</span>
                                    </button>
                                ))}
                            </div>
                        )}

                        {permissions.canCreate && (
                            <Button type="button" variant="primary" onClick={() => setFormModal({ open: true, data: null })} className="d-inline-flex align-items-center gap-1">
                                <IconPlus size={16} />
                                <span>Nueva Deuda</span>
                            </Button>
                        )}
                    </div>
                }
            />

            {!permissions.canView ? (
                <div className="alert alert-warning">No tienes permisos para consultar las deudas de {selectedCompany?.name || "esta empresa"}.</div>
            ) : isLoading ? (
                <SectionLoader message="Cargando deudas y cuotas..." />
            ) : isError ? (
                <div className="alert alert-danger">Error al cargar las deudas desde el servidor.</div>
            ) : (
                <>
                    {/* Tarjetas Resumen KPI */}
                    <div className="row g-3 mb-4">
                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card border-0 shadow-sm">
                                <div className="card-body">
                                    <div className="subheader">Deuda Total Comprometida</div>
                                    <div className="h2 mb-0 mt-1">{formatCurrency(summary?.totalDebt, activeCurrency)}</div>
                                </div>
                            </div>
                        </div>

                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card border-0 shadow-sm">
                                <div className="card-body">
                                    <div className="subheader">Total Amortizado</div>
                                    <div className="h2 mb-0 mt-1 text-success">{formatCurrency(summary?.totalPaid, activeCurrency)}</div>
                                </div>
                            </div>
                        </div>

                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card border-0 shadow-sm">
                                <div className="card-body">
                                    <div className="subheader">Saldo Pendiente</div>
                                    <div className="h2 mb-0 mt-1 text-danger">{formatCurrency(summary?.totalRemaining, activeCurrency)}</div>
                                </div>
                            </div>
                        </div>

                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card border-0 shadow-sm">
                                <div className="card-body">
                                    <div className="subheader">Deudas Activas</div>
                                    <div className="h2 mb-0 mt-1">
                                        {summary?.activeCount ?? 0} <span className="text-muted fs-5 fw-normal">de {summary?.totalCount ?? 0}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Listado Principal + Próximos Vencimientos */}
                    <div className="row g-4">
                        <div className="col-12 col-lg-8">
                            <div className="card border-0 shadow-sm">
                                <div className="card-header d-flex flex-wrap justify-content-between align-items-center gap-2">
                                    <h3 className="card-title mb-0">Compromisos ({selectedCompany ? selectedCompany.name : "Personal"})</h3>

                                    <select className="form-select form-select-sm w-auto" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} aria-label="Filtrar por estado">
                                        <option value="">Todos los estados</option>
                                        <option value="pending">Pendientes</option>
                                        <option value="partial">En curso</option>
                                        <option value="expired">Vencidas</option>
                                        <option value="paid">Saldadas</option>
                                    </select>
                                </div>

                                <div className="table-responsive">
                                    <table className="table table-vcenter card-table">
                                        <thead>
                                            <tr>
                                                <th>Deuda / Acreedor</th>
                                                <th>Modalidad</th>
                                                <th>Avance</th>
                                                <th className="text-end">Saldo</th>
                                                <th>Estado</th>
                                                <th className="text-end">Acciones</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {debts.length === 0 ? (
                                                <tr>
                                                    <td colSpan="6" className="text-center py-4 text-muted">
                                                        No hay deudas registradas en este contexto.
                                                    </td>
                                                </tr>
                                            ) : (
                                                debts.map((debt) => {
                                                    const statusMeta = DEBT_STATUS_META[debt.status] || DEBT_STATUS_META.pending;
                                                    const canRegisterPay = permissions.canUpdate && !["paid", "canceled"].includes(debt.status);

                                                    return (
                                                        <tr key={debt.id}>
                                                            <td>
                                                                <div className="fw-medium">{debt.title || debt.creditorName}</div>
                                                                <div className="text-muted small">{debt.creditorName}</div>
                                                            </td>
                                                            <td>
                                                                {debt.paymentMode === "installments" ? (
                                                                    <span className="small">
                                                                        {debt.installmentNumber} cuotas de <strong>{formatCurrency(debt.installmentAmount, debt.currency)}</strong>
                                                                    </span>
                                                                ) : (
                                                                    <span className="badge bg-purple-lt">Abonos libres</span>
                                                                )}
                                                            </td>
                                                            <td style={{ minWidth: "120px" }}>
                                                                <div className="d-flex justify-content-between small mb-1">
                                                                    <span>{debt.progressPercentage}%</span>
                                                                </div>
                                                                <div className="progress progress-xs">
                                                                    <div className="progress-bar bg-primary" style={{ width: `${debt.progressPercentage}%` }} />
                                                                </div>
                                                            </td>
                                                            <td className="text-end fw-bold">{formatCurrency(debt.remainingAmount, debt.currency)}</td>
                                                            <td>
                                                                <span className={`badge ${statusMeta.badgeClass}`}>{statusMeta.label}</span>
                                                            </td>
                                                            <td className="text-end">
                                                                <div className="btn-list flex-nowrap justify-content-end">
                                                                    <button type="button" className="btn btn-sm btn-outline-secondary" title="Ver cuotas / abonos" onClick={() => setDetailDebtId(debt.id)}>
                                                                        <IconEye size={15} />
                                                                    </button>

                                                                    {canRegisterPay && (
                                                                        <button
                                                                            type="button"
                                                                            className="btn btn-sm btn-outline-success"
                                                                            title="Registrar pago o abono"
                                                                            onClick={() =>
                                                                                setPaymentModal({
                                                                                    open: true,
                                                                                    debt,
                                                                                    installment: null,
                                                                                })
                                                                            }
                                                                        >
                                                                            <IconCash size={15} />
                                                                        </button>
                                                                    )}

                                                                    {permissions.canUpdate && (
                                                                        <button type="button" className="btn btn-sm btn-outline-primary" title="Editar deuda" onClick={() => setFormModal({ open: true, data: debt })}>
                                                                            <IconEdit size={15} />
                                                                        </button>
                                                                    )}

                                                                    {permissions.canDelete && (
                                                                        <button type="button" className="btn btn-sm btn-outline-danger" title="Eliminar deuda" onClick={() => setDebtIdToDelete(debt.id)}>
                                                                            <IconTrash size={15} />
                                                                        </button>
                                                                    )}
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    );
                                                })
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        {/* Barra Lateral: Próximas Cuotas por Vencer */}
                        <div className="col-12 col-lg-4">
                            <div className="card border-0 shadow-sm">
                                <div className="card-header">
                                    <h3 className="card-title mb-0 d-flex align-items-center gap-2">
                                        <IconCalendarEvent size={18} className="text-primary" />
                                        <span>Próximos Vencimientos</span>
                                    </h3>
                                </div>
                                <div className="list-group list-group-flush">
                                    {(summary?.upcomingInstallments || []).length === 0 ? (
                                        <div className="list-group-item text-muted small text-center py-4">No tienes cuotas próximas pendientes.</div>
                                    ) : (
                                        summary.upcomingInstallments.map((inst) => (
                                            <div key={inst.id} className="list-group-item d-flex align-items-center justify-content-between gap-2">
                                                <div className="min-w-0">
                                                    <div className="fw-medium text-truncate">{inst.debt?.title || `Deuda #${inst.debtId}`}</div>
                                                    <div className="text-muted small">
                                                        Cuota #{inst.installmentNumber} · Vence {inst.dueDate}
                                                    </div>
                                                </div>

                                                <div className="text-end">
                                                    <div className="fw-bold">{formatCurrency(inst.remainingAmount, inst.debt?.currency || activeCurrency)}</div>
                                                    {permissions.canUpdate && (
                                                        <button type="button" className="btn btn-sm btn-link p-0 text-success" disabled={isRegisteringPayment} onClick={() => handleQuickPayUpcoming(inst)}>
                                                            Marcar pagada
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {/* Modales */}
            <DebtFormModal isOpen={formModal.open} onClose={() => setFormModal({ open: false, data: null })} initialData={formModal.data} defaultCompanyId={selectedCompanyId} companies={companies} onSimulate={simulateDebt} isSimulating={isSimulating} onSubmit={handleSaveDebt} isSaving={isSaving} />

            <DebtPaymentModal isOpen={paymentModal.open} onClose={() => setPaymentModal({ open: false, debt: null, installment: null })} debt={paymentModal.debt} preselectedInstallment={paymentModal.installment} onSubmit={registerPayment} isSaving={isRegisteringPayment} />

            <DebtDetailModal
                isOpen={Boolean(detailDebtId)}
                onClose={() => setDetailDebtId(null)}
                debtId={detailDebtId}
                canPay={permissions.canUpdate}
                onPayInstallment={(debt, inst) => {
                    setDetailDebtId(null);
                    setPaymentModal({ open: true, debt, installment: inst });
                }}
            />

            <ConfirmDialog isOpen={Boolean(debtIdToDelete)} title="Eliminar deuda" message="¿Estás seguro de que deseas eliminar esta deuda? Esta acción enviará el registro a la papelera." variant="danger" confirmLabel="Eliminar" loading={isDeleting} onConfirm={handleConfirmDelete} onCancel={() => setDebtIdToDelete(null)} />
        </div>
    );
};
