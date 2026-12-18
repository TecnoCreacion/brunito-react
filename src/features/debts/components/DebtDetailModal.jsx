import { Modal } from "@/shared/components/Modal";
import { Button } from "@/shared/components/Button";
import { IconCash, IconCheck, IconFileDownload } from "@tabler/icons-react";
import { useDebtDetailQuery } from "../queries/useDebtDetailQuery";
import { SectionLoader } from "@/shared/components/SectionLoader";
import { CALCULATION_SOURCE_LABELS, DEBT_DIRECTION_META, DEBT_DIRECTIONS, DEBT_STATUS_META, INSTALLMENT_STATUS_META } from "../constants/debtConstants";

const formatCurrency = (val, currency = "CLP") =>
    new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency,
        maximumFractionDigits: currency === "CLP" ? 0 : 2,
    }).format(val || 0);

const formatPaidDateTime = (paidAt, paidDate) => {
    if (paidAt) {
        const d = new Date(String(paidAt).replace(" ", "T"));
        if (!Number.isNaN(d.getTime())) {
            return d.toLocaleString("es-CL", {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
            });
        }
    }
    return paidDate || null;
};

export const DebtDetailModal = ({ isOpen, onClose, debtId, canPay = true, onPayInstallment }) => {
    const { data: debt, isLoading } = useDebtDetailQuery(isOpen ? debtId : null);

    const statusMeta = DEBT_STATUS_META[debt?.status] || DEBT_STATUS_META.pending;
    const isReceivable = debt?.direction === DEBT_DIRECTIONS.RECEIVABLE;
    const directionMeta = DEBT_DIRECTION_META[debt?.direction] || DEBT_DIRECTION_META.payable;

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="lg" scrollable>
            <Modal.Header>{debt ? `${debt.title || debt.creditorName}` : "Detalle del Compromiso"}</Modal.Header>

            <Modal.Body>
                {isLoading || !debt ? (
                    <SectionLoader message="Cargando cronograma y comprobantes..." />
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
                                <div className="text-muted small">{isReceivable ? "Cobrado" : "Pagado"}</div>
                                <div className="fw-bold text-success">{formatCurrency(debt.paidAmount, debt.currency)}</div>
                            </div>
                            <div className="col-6 col-md-3">
                                <div className="text-muted small">Saldo pendiente</div>
                                <div className={`fw-bold ${isReceivable ? "text-teal" : "text-danger"}`}>{formatCurrency(debt.remainingAmount, debt.currency)}</div>
                            </div>
                        </div>

                        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3 pb-2 border-bottom">
                            <div className="small text-muted">
                                {isReceivable ? "Deudor:" : "Acreedor:"} <strong>{debt.creditorName}</strong>
                                {debt.interestRate !== null && ` · Interés: ${debt.interestRate}%`}
                                {debt.calculationSource && ` · ${CALCULATION_SOURCE_LABELS[debt.calculationSource] || ""}`}
                            </div>
                            <div className="d-flex align-items-center gap-2">
                                <span className={`badge ${directionMeta.badgeClass}`}>{directionMeta.label}</span>
                                <span className={`badge ${statusMeta.badgeClass}`}>{statusMeta.label}</span>
                            </div>
                        </div>

                        <h4 className="mb-2">{debt.paymentMode === "installments" ? "Cronograma de Cuotas" : isReceivable ? "Historial de Cobros / Abonos" : "Historial de Abonos"}</h4>

                        {debt.installments.length === 0 ? (
                            <div className="text-muted small py-3 text-center">Aún no hay cuotas ni abonos registrados en este compromiso.</div>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-vcenter card-table">
                                    <thead>
                                        <tr>
                                            <th>#</th>
                                            <th>Vencimiento</th>
                                            <th className="text-end">Monto</th>
                                            <th className="text-end">{isReceivable ? "Cobrado" : "Pagado"}</th>
                                            <th>Estado</th>
                                            <th>Respaldo</th>
                                            {canPay && <th className="text-end">Acción</th>}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {debt.installments.map((inst) => {
                                            const meta = INSTALLMENT_STATUS_META[inst.status] || INSTALLMENT_STATUS_META.pending;
                                            const isPayable = inst.status !== "paid";
                                            const isSyncedFinance = Boolean(inst.expenseId || inst.incomeId);

                                            return (
                                                <tr key={inst.id}>
                                                    <td>{inst.installmentNumber}</td>
                                                    <td className="text-muted text-nowrap">
                                                        <div>{inst.dueDate || "-"}</div>
                                                        {(inst.paidAt || inst.paidDate) && (
                                                            <div className="small text-success">
                                                                {isReceivable ? "Cobrado:" : "Pagado:"} {formatPaidDateTime(inst.paidAt, inst.paidDate)}
                                                            </div>
                                                        )}
                                                    </td>
                                                    <td className="text-end text-nowrap">{formatCurrency(inst.totalAmount, debt.currency)}</td>
                                                    <td className="text-end text-success text-nowrap">{formatCurrency(inst.paidAmount, debt.currency)}</td>
                                                    <td>
                                                        <span className={`badge ${meta.badgeClass}`}>{meta.label}</span>
                                                        {isSyncedFinance && (
                                                            <div className="small text-muted d-flex align-items-center gap-1 mt-1">
                                                                <IconCheck size={12} className="text-success" />
                                                                <span>{inst.incomeId ? "En Ingresos" : "En Gastos"}</span>
                                                            </div>
                                                        )}
                                                    </td>
                                                    <td>
                                                        {inst.receiptUrl ? (
                                                            <a href={inst.receiptUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-primary d-inline-flex align-items-center gap-1" title={inst.receiptName || "Ver comprobante"}>
                                                                <IconFileDownload size={14} />
                                                                <span>Ver</span>
                                                            </a>
                                                        ) : inst.paymentReference ? (
                                                            <span className="small text-muted">{inst.paymentReference}</span>
                                                        ) : (
                                                            <span className="small text-muted">—</span>
                                                        )}
                                                    </td>
                                                    {canPay && (
                                                        <td className="text-end">
                                                            {isPayable && (
                                                                <Button type="button" size="sm" variant={isReceivable ? "outline-teal" : "outline-success"} onClick={() => onPayInstallment(debt, inst)} className="d-inline-flex align-items-center gap-1">
                                                                    <IconCash size={14} />
                                                                    <span>{isReceivable ? "Cobrar" : "Pagar"}</span>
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
            </Modal.Body>

            <Modal.Footer className="justify-content-end">
                <Button type="button" variant="outline-secondary" onClick={onClose}>
                    Cerrar
                </Button>
            </Modal.Footer>
        </Modal>
    );
};
