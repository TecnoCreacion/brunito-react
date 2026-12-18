import { Modal } from "@/shared/components/Modal";
import { Button } from "@/shared/components/Button";
import { SectionLoader } from "@/shared/components/SectionLoader";
import { IconChartLine, IconFileDownload } from "@tabler/icons-react";
import { useRecurringExpenseHistoryQuery } from "../queries/useRecurringExpenseHistoryQuery";

const formatCurrency = (val, currency = "CLP") =>
    new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency,
        maximumFractionDigits: currency === "CLP" ? 0 : 2,
    }).format(val || 0);

export const RecurringExpenseHistoryModal = ({ isOpen, onClose, recurringExpense = null }) => {
    const { data: history = [], isLoading, isError } = useRecurringExpenseHistoryQuery(isOpen ? recurringExpense?.id : null);

    if (!recurringExpense) return null;

    const currency = recurringExpense.currency || "CLP";

    // Usar el promedio guardado por el backend (estimatedAmount) o calcularlo del historial si aún no existe
    const averageVal = history.length > 0 ? Number(recurringExpense.estimatedAmount ?? history.reduce((sum, h) => sum + Number(h.total || 0), 0) / history.length) : Number(recurringExpense.estimatedAmount || 0);

    const maxVal = Math.max(1, averageVal, ...history.map((h) => Number(h.total || 0)));

    // Dimensiones internas SVG
    const width = 640;
    const height = 210;
    const padLeft = 60;
    const padRight = 24;
    const padTop = 20;
    const padBottom = 34;
    const chartW = width - padLeft - padRight;
    const chartH = height - padTop - padBottom;

    const getX = (idx) => (history.length <= 1 ? padLeft + chartW / 2 : padLeft + (idx / (history.length - 1)) * chartW);
    const getY = (val) => padTop + chartH - (Math.max(0, Number(val || 0)) / maxVal) * chartH;

    const points = history.map((item, idx) => ({
        x: getX(idx),
        y: getY(item.total),
        val: Number(item.total || 0),
        label: String(item.expenseDate || "").slice(5), // MM-DD
    }));

    const paidLinePath = points.map((p) => `${p.x},${p.y}`).join(" ");
    const averageY = getY(averageVal);
    const yTicks = [0, 0.5, 1].map((t) => ({ value: Math.round(maxVal * t), y: getY(maxVal * t) }));

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="lg" scrollable>
            <Modal.Header>Historial de Precios · {recurringExpense.title}</Modal.Header>

            <Modal.Body>
                {isLoading ? (
                    <SectionLoader message="Cargando historial de pagos..." />
                ) : isError ? (
                    <div className="alert alert-danger mb-0">No se pudo cargar el historial de pagos.</div>
                ) : history.length === 0 ? (
                    <div className="text-center py-4 text-muted">Aún no has registrado pagos para este servicio.</div>
                ) : (
                    <>
                        <div className="card border shadow-none mb-3">
                            <div className="card-header py-2 d-flex flex-wrap align-items-center justify-content-between gap-2">
                                <div className="d-flex align-items-center gap-2">
                                    <IconChartLine size={18} className="text-primary" />
                                    <h4 className="card-title small mb-0">Variación pago a pago</h4>
                                </div>
                                <div className="d-flex align-items-center gap-3 small">
                                    <span className="d-inline-flex align-items-center gap-1">
                                        <span className="badge p-1" style={{ backgroundColor: "#d63939" }} />
                                        <span>Pagado</span>
                                    </span>
                                    <span className="d-inline-flex align-items-center gap-1">
                                        <span className="badge p-1" style={{ backgroundColor: "#2fb344" }} />
                                        <span>Promedio ({formatCurrency(averageVal, currency)})</span>
                                    </span>
                                </div>
                            </div>
                            <div className="card-body py-2 px-2">
                                <svg viewBox={`0 0 ${width} ${height}`} className="w-100" style={{ height: "210px", overflow: "visible" }}>
                                    {yTicks.map((tick) => (
                                        <g key={tick.value}>
                                            <line x1={padLeft} y1={tick.y} x2={width - padRight} y2={tick.y} stroke="#e9ecef" strokeDasharray="4 4" />
                                            <text x={padLeft - 8} y={tick.y + 4} textAnchor="end" fontSize="10" fill="#6c757d">
                                                {formatCurrency(tick.value, currency)}
                                            </text>
                                        </g>
                                    ))}

                                    {/* Línea verde: Promedio / Referencia */}
                                    {averageVal > 0 && (
                                        <line x1={padLeft} y1={averageY} x2={width - padRight} y2={averageY} stroke="#2fb344" strokeWidth="2" strokeDasharray="6 4">
                                            <title>{`Promedio de referencia: ${formatCurrency(averageVal, currency)}`}</title>
                                        </line>
                                    )}

                                    {/* Línea roja: Monto pagado */}
                                    {points.length > 1 && <polyline fill="none" stroke="#d63939" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" points={paidLinePath} />}
                                    {points.map((p, idx) => (
                                        <g key={idx}>
                                            <circle cx={p.x} cy={p.y} r="4.5" fill="#d63939" stroke="#fff" strokeWidth="1.5">
                                                <title>{`${p.label} · Pagado: ${formatCurrency(p.val, currency)}`}</title>
                                            </circle>
                                            <text x={p.x} y={height - 10} textAnchor="middle" fontSize="10" fill="#6c757d">
                                                {p.label}
                                            </text>
                                        </g>
                                    ))}
                                </svg>
                            </div>
                        </div>

                        <div className="table-responsive">
                            <table className="table table-vcenter card-table table-sm">
                                <thead>
                                    <tr>
                                        <th>Fecha</th>
                                        <th>Notas</th>
                                        <th className="text-end">Monto Pagado</th>
                                        <th className="text-end">Comprobante</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[...history].reverse().map((item) => (
                                        <tr key={item.id}>
                                            <td className="text-nowrap small">
                                                {item.expenseDate} {item.expenseTime ? `· ${item.expenseTime.slice(0, 5)}` : ""}
                                            </td>
                                            <td className="small text-muted">{item.notes || "—"}</td>
                                            <td className="text-end fw-bold text-nowrap">{formatCurrency(item.total, currency)}</td>
                                            <td className="text-end">
                                                {item.receiptPath ? (
                                                    <a href={`/storage/${item.receiptPath}`} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-primary d-inline-flex align-items-center gap-1">
                                                        <IconFileDownload size={14} />
                                                        <span>Ver</span>
                                                    </a>
                                                ) : (
                                                    <span className="small text-muted">—</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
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
