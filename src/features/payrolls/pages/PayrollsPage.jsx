import { useEffect, useState } from "react";
import { useDocumentTitle } from "@/shared/hooks/useDocumentTitle";
import { PageHeader } from "@/shared/components/PageHeader";
import { Button } from "@/shared/components/Button";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { SectionLoader } from "@/shared/components/SectionLoader";
import { IconCash, IconCheck, IconEdit, IconLock, IconPlus, IconReceipt2 } from "@tabler/icons-react";
import { useCompanies } from "@/features/companies";
import { usePayrollsManagement } from "../hooks/usePayrollsManagement";
import { GeneratePayrollModal } from "../components/GeneratePayrollModal";
import { EditSlipModal } from "../components/EditSlipModal";

const formatClp = (amount) => new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(amount || 0);

const STATUS_BADGES = {
    draft: { label: "Borrador", className: "bg-warning-lt text-warning" },
    approved: { label: "Aprobada", className: "bg-azure-lt text-azure" },
    paid: { label: "Pagada en Gastos", className: "bg-success-lt text-success" },
};

export const PayrollsPage = () => {
    useDocumentTitle("Remuneraciones Mensuales");

    const { companies, isLoading: isLoadingCompanies } = useCompanies();
    const [selectedCompanyId, setSelectedCompanyId] = useState(null);
    const [selectedPeriodId, setSelectedPeriodId] = useState(null);

    const [isGenerateOpen, setIsGenerateOpen] = useState(false);
    const [editingSlip, setEditingSlip] = useState(null);
    const [confirmAction, setConfirmAction] = useState(null);

    useEffect(() => {
        if (!selectedCompanyId && companies.length > 0) {
            setSelectedCompanyId(companies[0].id);
        }
    }, [companies, selectedCompanyId]);

    const { periods, activePeriod, permissions, isLoadingPeriods, isLoadingDetail, generatePeriod, isGenerating, updateSlip, isUpdatingSlip, approvePeriod, isApproving, payPeriod, isPaying } = usePayrollsManagement(selectedCompanyId, selectedPeriodId);

    useEffect(() => {
        if (periods.length > 0 && (!selectedPeriodId || !periods.some((p) => p.id === selectedPeriodId))) {
            setSelectedPeriodId(periods[0].id);
        } else if (periods.length === 0) {
            setSelectedPeriodId(null);
        }
    }, [periods, selectedPeriodId]);

    const handleConfirmAction = async () => {
        if (!confirmAction || !activePeriod) return;
        if (confirmAction === "approve") {
            await approvePeriod(activePeriod.id);
        } else if (confirmAction === "pay") {
            await payPeriod({ periodId: activePeriod.id, paymentData: {} });
        }
        setConfirmAction(null);
    };

    if (isLoadingCompanies) {
        return <SectionLoader message="Cargando empresas..." />;
    }

    return (
        <div className="container-fluid">
            <PageHeader
                title="Remuneraciones Mensuales"
                subtitle="Cálculo de liquidaciones de sueldo bajo legislación chilena y sincronización con Control de Gastos"
                actions={
                    <div className="d-flex flex-column flex-md-row gap-2 w-100 w-md-auto">
                        <select
                            className="form-select w-100 w-md-auto"
                            value={selectedCompanyId || ""}
                            onChange={(e) => {
                                setSelectedCompanyId(Number(e.target.value));
                                setSelectedPeriodId(null);
                            }}
                        >
                            {companies.map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.name}
                                </option>
                            ))}
                        </select>

                        {permissions.canManage && (
                            <Button variant="primary" onClick={() => setIsGenerateOpen(true)} className="d-inline-flex align-items-center justify-content-center gap-1 w-100 w-md-auto">
                                <IconPlus size={16} />
                                <span>Generar Mes</span>
                            </Button>
                        )}
                    </div>
                }
            />

            <div className="row g-4">
                {/* Columna Izquierda: Historial de Períodos Mensuales */}
                <div className="col-12 col-lg-3">
                    <div className="card border-0 shadow-sm">
                        <div className="card-header">
                            <h3 className="card-title mb-0">Períodos ({periods.length})</h3>
                        </div>

                        {isLoadingPeriods ? (
                            <div className="card-body">
                                <SectionLoader message="Cargando nóminas..." />
                            </div>
                        ) : periods.length === 0 ? (
                            <div className="card-body text-center text-muted small py-4">Aún no has generado remuneraciones para esta empresa.</div>
                        ) : (
                            <div className="list-group list-group-flush">
                                {periods.map((period) => {
                                    const isSelected = period.id === selectedPeriodId;
                                    const badge = STATUS_BADGES[period.status] || STATUS_BADGES.draft;

                                    return (
                                        <button key={period.id} type="button" onClick={() => setSelectedPeriodId(period.id)} className={`list-group-item list-group-item-action ${isSelected ? "active" : ""}`}>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <span className="fw-bold">
                                                    {String(period.month).padStart(2, "0")}/{period.year}
                                                </span>
                                                <span className={`badge ${isSelected ? "bg-white text-primary" : badge.className}`}>{badge.label}</span>
                                            </div>
                                            <div className={`small mt-1 ${isSelected ? "text-white-50" : "text-muted"}`}>Líquido: {formatClp(period.totalNetSalary)}</div>
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>

                {/* Columna Derecha: Liquidaciones del Período */}
                <div className="col-12 col-lg-9">
                    {isLoadingDetail ? (
                        <SectionLoader message="Calculando liquidaciones..." />
                    ) : !activePeriod ? (
                        <div className="card border-0 shadow-sm">
                            <div className="card-body text-center py-5 text-muted">
                                <IconReceipt2 size={42} className="mb-2" />
                                <div>Selecciona o genera un período mensual para revisar las liquidaciones.</div>
                            </div>
                        </div>
                    ) : (
                        <div className="card border-0 shadow-sm">
                            <div className="card-header d-flex flex-wrap justify-content-between align-items-center gap-2">
                                <div>
                                    <h3 className="card-title mb-0">
                                        Nómina {String(activePeriod.month).padStart(2, "0")}/{activePeriod.year}
                                    </h3>
                                    <div className="text-muted small">
                                        UF: {formatClp(activePeriod.ufValue)} · UTM: {formatClp(activePeriod.utmValue)} · IMM: {formatClp(activePeriod.minimumWage)}
                                    </div>
                                </div>

                                <div className="d-flex flex-wrap gap-2">
                                    {permissions.canApprove && activePeriod.status === "draft" && (
                                        <Button variant="outline-primary" size="sm" onClick={() => setConfirmAction("approve")} className="d-inline-flex align-items-center gap-1">
                                            <IconLock size={15} />
                                            <span>Aprobar y Cerrar</span>
                                        </Button>
                                    )}

                                    {permissions.canApprove && activePeriod.status !== "paid" && (
                                        <Button variant="success" size="sm" onClick={() => setConfirmAction("pay")} className="d-inline-flex align-items-center gap-1">
                                            <IconCash size={15} />
                                            <span>Registrar Pago en Gastos</span>
                                        </Button>
                                    )}
                                </div>
                            </div>

                            {/* Tarjetas Resumen del Período */}
                            <div className="card-body border-bottom bg-light-lt">
                                <div className="row g-3 text-center">
                                    <div className="col-6 col-md-3">
                                        <div className="text-muted small">Total Imponible</div>
                                        <div className="fw-bold fs-4">{formatClp(activePeriod.totalTaxable)}</div>
                                    </div>
                                    <div className="col-6 col-md-3">
                                        <div className="text-muted small">Descuentos Legales</div>
                                        <div className="fw-bold fs-4 text-danger">{formatClp(activePeriod.totalDeductions)}</div>
                                    </div>
                                    <div className="col-6 col-md-3">
                                        <div className="text-muted small">Total Líquido a Pagar</div>
                                        <div className="fw-bold fs-4 text-primary">{formatClp(activePeriod.totalNetSalary)}</div>
                                    </div>
                                    <div className="col-6 col-md-3">
                                        <div className="text-muted small">Costo Total Empresa</div>
                                        <div className="fw-bold fs-4 text-dark">{formatClp(activePeriod.totalEmployerCost)}</div>
                                    </div>
                                </div>
                            </div>

                            {/* Tabla de Liquidaciones */}
                            <div className="table-responsive">
                                <table className="table table-vcenter card-table">
                                    <thead>
                                        <tr>
                                            <th>Trabajador</th>
                                            <th className="text-center">Días</th>
                                            <th className="text-end">Total Imponible</th>
                                            <th className="text-end">No Imponible</th>
                                            <th className="text-end">Descuentos</th>
                                            <th className="text-end">Alcance Líquido</th>
                                            <th className="text-end">Costo Empresa</th>
                                            {activePeriod.status === "draft" && permissions.canManage && <th className="text-end">Ajustar</th>}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {activePeriod.slips.map((slip) => (
                                            <tr key={slip.id}>
                                                <td>
                                                    <div className="fw-semibold">{slip.employee?.full_name}</div>
                                                    <div className="text-muted small">{slip.employee?.rut}</div>
                                                </td>
                                                <td className="text-center">
                                                    <span className="badge bg-azure-lt">{slip.workedDays} d</span>
                                                </td>
                                                <td className="text-end">{formatClp(slip.totalTaxable)}</td>
                                                <td className="text-end">{formatClp(slip.totalNonTaxable)}</td>
                                                <td className="text-end text-danger">-{formatClp(slip.totalLegalDeductions + slip.salaryAdvances + slip.otherDeductions)}</td>
                                                <td className="text-end fw-bold text-primary">{formatClp(slip.netSalary)}</td>
                                                <td className="text-end text-muted">{formatClp(slip.totalEmployerCost)}</td>
                                                {activePeriod.status === "draft" && permissions.canManage && (
                                                    <td className="text-end">
                                                        <button type="button" className="btn btn-sm btn-outline-secondary" title="Editar días, horas extras o bonos" onClick={() => setEditingSlip(slip)}>
                                                            <IconEdit size={14} />
                                                        </button>
                                                    </td>
                                                )}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <GeneratePayrollModal
                isOpen={isGenerateOpen}
                onClose={(created) => {
                    setIsGenerateOpen(false);
                    if (created?.id) setSelectedPeriodId(created.id);
                }}
                onSubmit={generatePeriod}
                isSaving={isGenerating}
            />

            <EditSlipModal
                isOpen={Boolean(editingSlip)}
                onClose={() => setEditingSlip(null)}
                slip={editingSlip}
                onSubmit={(formData) =>
                    updateSlip({
                        periodId: activePeriod.id,
                        slipId: editingSlip.id,
                        formData,
                    })
                }
                isSaving={isUpdatingSlip}
            />

            <ConfirmDialog
                isOpen={Boolean(confirmAction)}
                title={confirmAction === "pay" ? "Pagar nómina y registrar gastos" : "Aprobar período de remuneraciones"}
                message={confirmAction === "pay" ? "Se registrarán automáticamente las remuneraciones pagadas en el módulo Control de Gastos de esta empresa. ¿Deseas continuar?" : "Una vez aprobado el período, las liquidaciones quedarán cerradas y no podrán editarse. ¿Continuar?"}
                variant={confirmAction === "pay" ? "primary" : "warning"}
                confirmLabel={confirmAction === "pay" ? "Confirmar Pago" : "Aprobar"}
                loading={isApproving || isPaying}
                onConfirm={handleConfirmAction}
                onCancel={() => setConfirmAction(null)}
            />
        </div>
    );
};
