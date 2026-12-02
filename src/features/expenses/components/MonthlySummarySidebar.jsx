import { IconCalendarStats, IconRepeat, IconReceipt, IconBuildingBank } from "@tabler/icons-react";

const formatCurrency = (amount) => new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(amount || 0);

export const MonthlySummarySidebar = ({ summary, isLoading = false, contextLabel = "Personal" }) => {
    if (isLoading) {
        return (
            <div className="card shadow-sm border-0">
                <div className="card-body text-center py-5 text-muted">
                    <div className="spinner-border spinner-border-sm text-primary mb-2" role="status" />
                    <div className="small">Calculando resumen mensual...</div>
                </div>
            </div>
        );
    }

    const grandTotal = summary?.grandTotal ?? 0;
    const fixedTotal = summary?.fixedTotal ?? 0;
    const currentTotal = summary?.currentTotal ?? 0;
    const fixedItems = summary?.fixedItems ?? [];

    const fixedPercent = grandTotal > 0 ? Math.round((fixedTotal / grandTotal) * 100) : 0;
    const currentPercent = grandTotal > 0 ? 100 - fixedPercent : 0;

    return (
        <div className="d-flex flex-column gap-3">
            {/* Tarjeta Principal de Resumen del Mes */}
            <div className="card shadow-sm border-0">
                <div className="card-header">
                    <div className="d-flex align-items-center gap-2">
                        <IconCalendarStats size={20} className="text-primary" />
                        <h3 className="card-title mb-0">Resumen Mensual ({contextLabel})</h3>
                    </div>
                </div>

                <div className="card-body">
                    <div className="text-muted small text-uppercase fw-bold mb-1">Total Gastado en el Mes</div>
                    <div className="h2 fw-bold text-dark mb-3">{formatCurrency(grandTotal)}</div>

                    {/* Barra de distribución visual: Gastos Actuales vs Gastos Fijos */}
                    <div className="progress progress-separated mb-3" style={{ height: "8px" }}>
                        <div className="progress-bar bg-primary" role="progressbar" style={{ width: `${currentPercent}%` }} title={`Gastos Actuales: ${currentPercent}%`} />
                        <div className="progress-bar bg-warning" role="progressbar" style={{ width: `${fixedPercent}%` }} title={`Gastos Fijos: ${fixedPercent}%`} />
                    </div>

                    {/* Desglose Gastos Actuales (Variables) */}
                    <div className="d-flex align-items-center justify-content-between py-2 border-bottom">
                        <div className="d-flex align-items-center gap-2">
                            <span className="avatar avatar-xs bg-primary-lt text-primary">
                                <IconReceipt size={14} />
                            </span>
                            <div>
                                <div className="fw-medium">Gastos Actuales</div>
                                <div className="text-muted" style={{ fontSize: "0.72rem" }}>
                                    Consumos variables del mes
                                </div>
                            </div>
                        </div>
                        <div className="text-end">
                            <div className="fw-bold">{formatCurrency(currentTotal)}</div>
                            <div className="text-muted small">{currentPercent}%</div>
                        </div>
                    </div>

                    {/* Desglose Gastos Fijos (Luz, Agua, Gas, etc.) */}
                    <div className="d-flex align-items-center justify-content-between pt-2">
                        <div className="d-flex align-items-center gap-2">
                            <span className="avatar avatar-xs bg-warning-lt text-warning">
                                <IconRepeat size={14} />
                            </span>
                            <div>
                                <div className="fw-medium">Gastos Fijos</div>
                                <div className="text-muted" style={{ fontSize: "0.72rem" }}>
                                    Servicios básicos y recurrentes
                                </div>
                            </div>
                        </div>
                        <div className="text-end">
                            <div className="fw-bold">{formatCurrency(fixedTotal)}</div>
                            <div className="text-muted small">{fixedPercent}%</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Detalle rápido de Gastos Fijos del Mes (Luz, Agua, Gas, etc.) */}
            <div className="card shadow-sm border-0">
                <div className="card-header">
                    <div className="d-flex align-items-center gap-2">
                        <IconBuildingBank size={18} className="text-warning" />
                        <h4 className="card-title mb-0">Detalle Gastos Fijos</h4>
                    </div>
                </div>

                <div className="list-group list-group-flush">
                    {fixedItems.length === 0 ? (
                        <div className="list-group-item text-muted small text-center py-4">No hay gastos fijos registrados en este mes.</div>
                    ) : (
                        fixedItems.map((item) => (
                            <div key={item.id} className="list-group-item d-flex align-items-center justify-content-between py-2">
                                <div className="text-truncate me-2">
                                    <div className="fw-medium text-truncate">{item.title}</div>
                                    <div className="text-muted" style={{ fontSize: "0.72rem" }}>
                                        {item.expenseDate}
                                    </div>
                                </div>
                                <span className="badge bg-warning-lt text-warning fw-bold">{formatCurrency(item.total)}</span>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};
