import { useState } from "react";
import { useDocumentTitle } from "@/shared/hooks/useDocumentTitle";
import { PageHeader } from "@/shared/components/PageHeader";
import { Button } from "@/shared/components/Button";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { SectionLoader } from "@/shared/components/SectionLoader";
import { IconArrowDownLeft, IconArrowUpRight, IconBuilding, IconCalendarEvent, IconCash, IconEdit, IconEye, IconHistory, IconPlus, IconTrash, IconUser } from "@tabler/icons-react";
import { useDebtsDashboard } from "../hooks/useDebtsDashboard";
import { DEBT_DIRECTION_META, DEBT_DIRECTIONS, DEBT_STATUS_META } from "../constants/debtConstants";
import { DebtFormModal } from "../components/DebtFormModal";
import { DebtPaymentModal } from "../components/DebtPaymentModal";
import { DebtDetailModal } from "../components/DebtDetailModal";
import { DebtHistoryModal } from "../components/DebtHistoryModal";

const formatCurrency = (val, currency = "CLP") =>
    new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency,
        maximumFractionDigits: currency === "CLP" ? 0 : 2,
    }).format(val || 0);

export const DebtsPage = () => {
    useDocumentTitle("Deudas y Cuotas");

    const { companies, hasCompanies, selectedCompanyId, selectedCompany, setSelectedCompanyId, directionFilter, setDirectionFilter, statusFilter, setStatusFilter, permissions, debts, summary, isLoading, isError, simulateDebt, isSimulating, createDebt, updateDebt, deleteDebt, registerPayment, payInstallment, isSaving, isDeleting, isRegisteringPayment } = useDebtsDashboard();

    const [formModal, setFormModal] = useState({ open: false, data: null, defaultDirection: DEBT_DIRECTIONS.PAYABLE });
    const [paymentModal, setPaymentModal] = useState({ open: false, debt: null, installment: null });
    const [detailDebtId, setDetailDebtId] = useState(null);
    const [debtIdToDelete, setDebtIdToDelete] = useState(null);
    const [historyDebt, setHistoryDebt] = useState(null);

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

    const netPos = summary?.netPosition ?? 0;

    return (
        <div className="container-fluid pb-4">
            <PageHeader
                title="Deudas, Cuotas y Cobranzas"
                subtitle={`Control de cuentas por pagar y por cobrar ${hasCompanies ? "personales y empresariales" : "personales"}`}
                actions={
                    <div className="d-flex flex-wrap align-items-center gap-2">
                        {hasCompanies && (
                            <div className="btn-group" role="group" aria-label="Contexto financiero">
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
                            <Button
                                type="button"
                                variant="primary"
                                onClick={() =>
                                    setFormModal({
                                        open: true,
                                        data: null,
                                        defaultDirection: directionFilter || DEBT_DIRECTIONS.PAYABLE,
                                    })
                                }
                                className="d-inline-flex align-items-center gap-1"
                            >
                                <IconPlus size={16} />
                                <span>Nuevo Compromiso</span>
                            </Button>
                        )}
                    </div>
                }
            />

            {!permissions.canView ? (
                <div className="alert alert-warning">No tienes permisos para consultar los compromisos de {selectedCompany?.name || "esta empresa"}.</div>
            ) : isLoading ? (
                <SectionLoader message="Cargando deudas, cobranzas y cuotas..." />
            ) : isError ? (
                <div className="alert alert-danger">Error al cargar la información desde el servidor.</div>
            ) : (
                <>
                    {/* Tarjetas Resumen KPI */}
                    <div className="row g-3 mb-4">
                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card border-0 shadow-sm">
                                <div className="card-body">
                                    <div className="subheader text-danger">Por Pagar (Debo)</div>
                                    <div className="h2 mb-0 mt-1 text-danger">{formatCurrency(summary?.payableRemaining, activeCurrency)}</div>
                                    <div className="text-muted small mt-1">{summary?.payableActiveCount ?? 0} compromiso(s) activo(s)</div>
                                </div>
                            </div>
                        </div>

                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card border-0 shadow-sm">
                                <div className="card-body">
                                    <div className="subheader text-teal">Por Cobrar (Me deben)</div>
                                    <div className="h2 mb-0 mt-1 text-teal">{formatCurrency(summary?.receivableRemaining, activeCurrency)}</div>
                                    <div className="text-muted small mt-1">{summary?.receivableActiveCount ?? 0} cuenta(s) por cobrar</div>
                                </div>
                            </div>
                        </div>

                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card border-0 shadow-sm">
                                <div className="card-body">
                                    <div className="subheader">Posición Neta Pendiente</div>
                                    <div className={`h2 mb-0 mt-1 ${netPos >= 0 ? "text-success" : "text-warning"}`}>{formatCurrency(netPos, activeCurrency)}</div>
                                    <div className="text-muted small mt-1">Por cobrar menos por pagar</div>
                                </div>
                            </div>
                        </div>

                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card border-0 shadow-sm">
                                <div className="card-body">
                                    <div className="subheader">Total Amortizado / Cobrado</div>
                                    <div className="h2 mb-0 mt-1 text-dark">{formatCurrency(summary?.totalPaid, activeCurrency)}</div>
                                    <div className="text-muted small mt-1">
                                        {summary?.activeCount ?? 0} de {summary?.totalCount ?? 0} activos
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
                                    <div className="d-flex flex-wrap align-items-center gap-2">
                                        <h3 className="card-title mb-0">Registros ({selectedCompany ? selectedCompany.name : "Personal"})</h3>

                                        <div className="btn-group btn-group-sm" role="group" aria-label="Filtrar dirección">
                                            <button type="button" className={`btn ${directionFilter === "" ? "btn-dark" : "btn-outline-secondary"}`} onClick={() => setDirectionFilter("")}>
                                                Todos
                                            </button>
                                            <button type="button" className={`btn ${directionFilter === DEBT_DIRECTIONS.PAYABLE ? "btn-danger" : "btn-outline-danger"}`} onClick={() => setDirectionFilter(DEBT_DIRECTIONS.PAYABLE)}>
                                                Por Pagar
                                            </button>
                                            <button type="button" className={`btn ${directionFilter === DEBT_DIRECTIONS.RECEIVABLE ? "btn-teal" : "btn-outline-teal"}`} onClick={() => setDirectionFilter(DEBT_DIRECTIONS.RECEIVABLE)}>
                                                Por Cobrar
                                            </button>
                                        </div>
                                    </div>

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
                                                <th>Tipo</th>
                                                <th>Concepto / Contraparte</th>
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
                                                    <td colSpan="7" className="text-center py-4 text-muted">
                                                        No hay registros en este contexto y filtro.
                                                    </td>
                                                </tr>
                                            ) : (
                                                debts.map((debt) => {
                                                    const statusMeta = DEBT_STATUS_META[debt.status] || DEBT_STATUS_META.pending;
                                                    const isReceivable = debt.direction === DEBT_DIRECTIONS.RECEIVABLE;
                                                    const dirMeta = DEBT_DIRECTION_META[debt.direction] || DEBT_DIRECTION_META.payable;
                                                    const canRegisterPay = permissions.canUpdate && !["paid", "canceled"].includes(debt.status);

                                                    return (
                                                        <tr key={debt.id}>
                                                            <td>
                                                                <span className={`badge ${dirMeta.badgeClass} d-inline-flex align-items-center gap-1`}>
                                                                    {isReceivable ? <IconArrowDownLeft size={13} /> : <IconArrowUpRight size={13} />}
                                                                    <span>{dirMeta.label}</span>
                                                                </span>
                                                            </td>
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
                                                            <td style={{ minWidth: "110px" }}>
                                                                <div className="d-flex justify-content-between small mb-1">
                                                                    <span>{debt.progressPercentage}%</span>
                                                                </div>
                                                                <div className="progress progress-xs">
                                                                    <div className={`progress-bar ${isReceivable ? "bg-teal" : "bg-primary"}`} style={{ width: `${debt.progressPercentage}%` }} />
                                                                </div>
                                                            </td>
                                                            <td className="text-end fw-bold">{formatCurrency(debt.remainingAmount, debt.currency)}</td>
                                                            <td>
                                                                <span className={`badge ${statusMeta.badgeClass}`}>{statusMeta.label}</span>
                                                            </td>
                                                            <td className="text-end">
                                                                <div className="btn-list flex-nowrap justify-content-end">
                                                                    <button type="button" className="btn btn-sm btn-outline-secondary" title="Ver cuotas, abonos y comprobantes" onClick={() => setDetailDebtId(debt.id)}>
                                                                        <IconEye size={15} />
                                                                    </button>

                                                                    <button type="button" className="btn btn-sm btn-outline-azure" title="Ver historial y evolución" onClick={() => setHistoryDebt(debt)}>
                                                                        <IconHistory size={15} />
                                                                    </button>

                                                                    {canRegisterPay && (
                                                                        <button
                                                                            type="button"
                                                                            className={`btn btn-sm ${isReceivable ? "btn-outline-teal" : "btn-outline-success"}`}
                                                                            title={isReceivable ? "Registrar cobro o abono" : "Registrar pago o abono"}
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
                                                                        <button
                                                                            type="button"
                                                                            className="btn btn-sm btn-outline-primary"
                                                                            title="Editar compromiso"
                                                                            onClick={() =>
                                                                                setFormModal({
                                                                                    open: true,
                                                                                    data: debt,
                                                                                    defaultDirection: debt.direction,
                                                                                })
                                                                            }
                                                                        >
                                                                            <IconEdit size={15} />
                                                                        </button>
                                                                    )}

                                                                    {permissions.canDelete && (
                                                                        <button type="button" className="btn btn-sm btn-outline-danger" title="Eliminar compromiso" onClick={() => setDebtIdToDelete(debt.id)}>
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

                        {/* Barra Lateral: Próximos Vencimientos */}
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
                                        summary.upcomingInstallments.map((inst) => {
                                            const isReceivable = inst.debt?.direction === DEBT_DIRECTIONS.RECEIVABLE;

                                            return (
                                                <div key={inst.id} className="list-group-item d-flex align-items-center justify-content-between gap-2">
                                                    <div className="min-w-0">
                                                        <div className="d-flex align-items-center gap-1">
                                                            <span className={`badge ${isReceivable ? "bg-teal-lt text-teal" : "bg-red-lt text-red"}`}>{isReceivable ? "Cobrar" : "Pagar"}</span>
                                                            <span className="fw-medium text-truncate">{inst.debt?.title || `Compromiso #${inst.debtId}`}</span>
                                                        </div>
                                                        <div className="text-muted small mt-1">
                                                            Cuota #{inst.installmentNumber} · Vence {inst.dueDate}
                                                        </div>
                                                    </div>

                                                    <div className="text-end">
                                                        <div className={`fw-bold ${isReceivable ? "text-teal" : "text-dark"}`}>{formatCurrency(inst.remainingAmount, inst.debt?.currency || activeCurrency)}</div>
                                                        {permissions.canUpdate && (
                                                            <button type="button" className={`btn btn-sm btn-link p-0 ${isReceivable ? "text-teal" : "text-success"}`} disabled={isRegisteringPayment} onClick={() => handleQuickPayUpcoming(inst)}>
                                                                {isReceivable ? "Marcar cobrada" : "Marcar pagada"}
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {/* Modales */}
            <DebtFormModal isOpen={formModal.open} onClose={() => setFormModal({ open: false, data: null, defaultDirection: DEBT_DIRECTIONS.PAYABLE })} initialData={formModal.data} defaultCompanyId={selectedCompanyId} defaultDirection={formModal.defaultDirection} companies={companies} onSimulate={simulateDebt} isSimulating={isSimulating} onSubmit={handleSaveDebt} isSaving={isSaving} />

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

            <DebtHistoryModal isOpen={Boolean(historyDebt)} onClose={() => setHistoryDebt(null)} debt={historyDebt} />

            <ConfirmDialog isOpen={Boolean(debtIdToDelete)} title="Eliminar compromiso" message="¿Estás seguro de que deseas eliminar este registro? Esta acción lo enviará a la papelera." variant="danger" confirmLabel="Eliminar" loading={isDeleting} onConfirm={handleConfirmDelete} onCancel={() => setDebtIdToDelete(null)} />
        </div>
    );
};
