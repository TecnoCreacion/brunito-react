import { Modal } from "@/shared/components/Modal/Modal";
import { Button } from "@/shared/components/Button";
import { IconCash } from "@tabler/icons-react";
import { useDebtDetailQuery } from "../queries/useDebtDetailQuery";
import { SectionLoader } from "@/shared/components/SectionLoader";
import { CALCULATION_SOURCE_LABELS, DEBT_STATUS_META, INSTALLMENT_STATUS_META } from "../constants/debtConstants";

const formatCurrency = (val, currency = "CLP") =>
    new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency,
        maximumFractionDigits: currency === "CLP" ? 0 : 2,
    }).format(val || 0);

export const DebtDetailModal = ({ isOpen, onClose, debtId, canPay = true, onPayInstallment }) => {
    const { data: debt, isLoading } = useDebtDetailQuery(isOpen ? debtId : null);

    const statusMeta = DEBT_STATUS_META[debt?.status] || DEBT_STATUS_META.pending;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={debt ? `${debt.title || debt.creditorName}` : "Detalle de Deuda"}
            size="lg"
            footer={
                <div className="d-flex justify-content-end w-100">
                    <Button type="button" variant="outline-secondary" onClick={onClose}>
                        Cerrar
                    </Button>
                </div>
            }
        >
            {isLoading || !debt ? (
                <SectionLoader message="Cargando cronograma de pagos..." />
            ) : (
                <div>
                    <div className="row g-3 mb-3">
                        <div className="col-6 col-md-3">
                            <div className="text-muted small">Capital</div>
                            <div className="fw-bold">{formatCurrency(debt.amount, debt.currency)}</div>
                        </div>
                        <div className="col-6 col-md-3">
                            <div className="text-muted small">Total c/ cargos</div>
                            <div className="fw-bold">{formatCurrency(debt.total, debt.currency)}</div>
                        </div>
                        <div className="col-6 col-md-3">
                            <div className="text-muted small">Pagado</div>
                            <div className="fw-bold text-success">{formatCurrency(debt.paidAmount, debt.currency)}</div>
                        </div>
                        <div className="col-6 col-md-3">
                            <div className="text-muted small">Saldo pendiente</div>
                            <div className="fw-bold text-danger">{formatCurrency(debt.remainingAmount, debt.currency)}</div>
                        </div>
                    </div>

                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3 pb-2 border-bottom">
                        <div className="small text-muted">
                            Acreedor: <strong>{debt.creditorName}</strong>
                            {debt.interestRate !== null && ` · Interés: ${debt.interestRate}%`}
                            {debt.calculationSource && ` · ${CALCULATION_SOURCE_LABELS[debt.calculationSource] || ""}`}
                        </div>
                        <span className={`badge ${statusMeta.badgeClass}`}>{statusMeta.label}</span>
                    </div>

                    <h4 className="mb-2">{debt.paymentMode === "installments" ? "Cronograma de Cuotas" : "Historial de Abonos"}</h4>

                    {debt.installments.length === 0 ? (
                        <div className="text-muted small py-3 text-center">Aún no hay cuotas ni abonos registrados en esta deuda.</div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-vcenter card-table">
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Vencimiento</th>
                                        <th className="text-end">Monto</th>
                                        <th className="text-end">Pagado</th>
                                        <th>Estado</th>
                                        {canPay && <th className="text-end">Acción</th>}
                                    </tr>
                                </thead>
                                <tbody>
                                    {debt.installments.map((inst) => {
                                        const meta = INSTALLMENT_STATUS_META[inst.status] || INSTALLMENT_STATUS_META.pending;
                                        const isPayable = inst.status !== "paid";

                                        return (
                                            <tr key={inst.id}>
                                                <td>{inst.installmentNumber}</td>
                                                <td className="text-muted">{inst.dueDate || "-"}</td>
                                                <td className="text-end">{formatCurrency(inst.totalAmount, debt.currency)}</td>
                                                <td className="text-end text-success">{formatCurrency(inst.paidAmount, debt.currency)}</td>
                                                <td>
                                                    <span className={`badge ${meta.badgeClass}`}>{meta.label}</span>
                                                </td>
                                                {canPay && (
                                                    <td className="text-end">
                                                        {isPayable && (
                                                            <Button type="button" size="sm" variant="outline-success" onClick={() => onPayInstallment(debt, inst)} className="d-inline-flex align-items-center gap-1">
                                                                <IconCash size={14} />
                                                                <span>Pagar</span>
                                                            </Button>
                                                        )}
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
            )}
        </Modal>
    );
};
