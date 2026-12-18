import { Modal } from "@/shared/components/Modal";
import { Button } from "@/shared/components/Button";
import { SectionLoader } from "@/shared/components/SectionLoader";
import { useDebtHistoryQuery } from "../queries/useDebtHistoryQuery";
import { DebtHistoryChart } from "./DebtHistoryChart";
import { DEBT_DIRECTIONS } from "../constants/debtConstants";

const formatCurrency = (val, currency = "CLP") =>
    new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency,
        maximumFractionDigits: currency === "CLP" ? 0 : 2,
    }).format(val || 0);

const formatDateTime = (isoString) => {
    if (!isoString) return "—";
    const d = new Date(String(isoString).replace(" ", "T"));
    if (Number.isNaN(d.getTime())) return String(isoString);
    return d.toLocaleString("es-CL", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

const EVENT_BADGES = {
    created: { label: "Creación", className: "bg-azure-lt text-azure" },
    updated: { label: "Actualización", className: "bg-warning-lt text-warning" },
    payment_registered: { label: "Movimiento", className: "bg-success-lt text-success" },
    canceled: { label: "Cancelación", className: "bg-danger-lt text-danger" },
    deleted: { label: "Eliminación", className: "bg-danger-lt text-danger" },
};

export const DebtHistoryModal = ({ isOpen, onClose, debt = null }) => {
    const { data: history = [], isLoading, isError } = useDebtHistoryQuery(isOpen ? debt?.id : null);

    if (!debt) return null;

    const currency = debt.currency || "CLP";
    const isReceivable = debt.direction === DEBT_DIRECTIONS.RECEIVABLE;

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="lg" scrollable>
            <Modal.Header>Historial de Cambios · {debt.title || debt.creditorName}</Modal.Header>

            <Modal.Body>
                {isLoading ? (
                    <SectionLoader message="Cargando historial y gráfico de evolución..." />
                ) : isError ? (
                    <div className="alert alert-danger mb-0">No se pudo cargar el historial de este compromiso.</div>
                ) : history.length === 0 ? (
                    <div className="text-center py-4 text-muted">No hay eventos históricos registrados para este compromiso.</div>
                ) : (
                    <>
                        <DebtHistoryChart history={history} currency={currency} direction={debt.direction} />

                        <div className="table-responsive">
                            <table className="table table-vcenter card-table table-sm">
                                <thead>
                                    <tr>
                                        <th>Fecha y Hora</th>
                                        <th>Evento</th>
                                        <th>Detalle</th>
                                        <th className="text-end">Total</th>
                                        <th className="text-end">{isReceivable ? "Cobrado" : "Pagado"}</th>
                                        <th>Usuario</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {history.map((item) => {
                                        const badge = EVENT_BADGES[item.eventType] || EVENT_BADGES.updated;
                                        const totalChanged = item.previousTotal !== null && item.newTotal !== null && Number(item.previousTotal) !== Number(item.newTotal);

                                        return (
                                            <tr key={item.id}>
                                                <td className="text-muted text-nowrap small">{formatDateTime(item.createdAt)}</td>
                                                <td>
                                                    <span className={`badge ${badge.className}`}>{badge.label}</span>
                                                </td>
                                                <td className="small">{item.description}</td>
                                                <td className="text-end text-nowrap small">
                                                    {totalChanged ? (
                                                        <span>
                                                            <span className="text-muted text-decoration-line-through me-1">{formatCurrency(item.previousTotal, currency)}</span>
                                                            <strong>{formatCurrency(item.newTotal, currency)}</strong>
                                                        </span>
                                                    ) : (
                                                        formatCurrency(item.newTotal ?? item.previousTotal, currency)
                                                    )}
                                                </td>
                                                <td className="text-end text-nowrap small text-success fw-medium">{formatCurrency(item.newPaidAmount, currency)}</td>
                                                <td className="text-muted small">{item.user?.name || "Sistema"}</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </>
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
