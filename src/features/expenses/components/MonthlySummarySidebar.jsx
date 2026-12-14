import { IconCalendarStats, IconRepeat, IconReceipt, IconBuildingBank, IconArrowUpRight, IconArrowDownRight, IconScale } from "@tabler/icons-react";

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

    const totalIncome = summary?.performance?.totalIncome ?? summary?.incomes?.grandTotal ?? 0;
    const totalExpense = summary?.performance?.totalExpense ?? summary?.grandTotal ?? 0;
    const netBalance = summary?.performance?.netBalance ?? totalIncome - totalExpense;
    const marginRate = summary?.performance?.marginRate ?? 0;
    const isPositive = netBalance >= 0;

    const fixedTotal = summary?.fixedTotal ?? 0;
    const currentTotal = summary?.currentTotal ?? 0;
    const fixedItems = summary?.fixedItems ?? [];

    const fixedPercent = totalExpense > 0 ? Math.round((fixedTotal / totalExpense) * 100) : 0;
    const currentPercent = totalExpense > 0 ? 100 - fixedPercent : 0;

    return (
        <div className="d-flex flex-column gap-3">
            {/* Tarjeta 1: Rendimiento Neto Mensual (Ingresos vs Egresos) */}
            <div className="card shadow-sm border-0">
                <div className="card-header d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-2">
                        <IconScale size={20} className="text-primary" />
                        <h3 className="card-title mb-0">Rendimiento ({contextLabel})</h3>
                    </div>
                    <span className={`badge ${isPositive ? "bg-success-lt text-success" : "bg-danger-lt text-danger"}`}>{marginRate > 0 ? `+${marginRate}%` : `${marginRate}%`}</span>
                </div>

                <div className="card-body">
                    <div className="text-muted small text-uppercase fw-bold mb-1">Balance Neto del Mes</div>
                    <div className={`h2 fw-bold mb-3 ${isPositive ? "text-success" : "text-danger"}`}>{formatCurrency(netBalance)}</div>

                    <div className="row g-2">
                        <div className="col-6">
                            <div className="border rounded p-2 bg-success-lt">
                                <div className="d-flex align-items-center gap-1 text-success small fw-semibold">
                                    <IconArrowUpRight size={15} />
                                    <span>Ingresos</span>
                                </div>
                                <div className="fw-bold text-dark mt-1">{formatCurrency(totalIncome)}</div>
                            </div>
                        </div>

                        <div className="col-6">
                            <div className="border rounded p-2 bg-danger-lt">
                                <div className="d-flex align-items-center gap-1 text-danger small fw-semibold">
                                    <IconArrowDownRight size={15} />
                                    <span>Egresos</span>
                                </div>
                                <div className="fw-bold text-dark mt-1">{formatCurrency(totalExpense)}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tarjeta 2: Estructura de Egresos (Actuales vs Fijos) */}
            <div className="card shadow-sm border-0">
                <div className="card-header">
                    <div className="d-flex align-items-center gap-2">
                        <IconCalendarStats size={20} className="text-primary" />
                        <h3 className="card-title mb-0">Composición de Egresos</h3>
                    </div>
                </div>

                <div className="card-body">
                    <div className="progress progress-separated mb-3" style={{ height: "8px" }}>
                        <div className="progress-bar bg-primary" role="progressbar" style={{ width: `${currentPercent}%` }} title={`Gastos Actuales: ${currentPercent}%`} />
                        <div className="progress-bar bg-warning" role="progressbar" style={{ width: `${fixedPercent}%` }} title={`Gastos Fijos: ${fixedPercent}%`} />
                    </div>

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

            {/* Tarjeta 3: Detalle rápido de Gastos Fijos */}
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
