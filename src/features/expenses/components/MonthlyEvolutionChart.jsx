import { useMemo, useState } from "react";
import { IconChartBar, IconArrowLeft } from "@tabler/icons-react";

const formatCurrency = (amount) => new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(amount || 0);

export const MonthlyEvolutionChart = ({ movements = [], year, month, monthLabel = "", contextLabel = "Personal", selectedDay = null, onSelectDay = null, onBackToAnnual = null, isLoading = false }) => {
    const [viewMode, setViewMode] = useState("daily"); // "daily" (Barras Ingreso/Egreso) | "cumulative" (Saldo acumulado)

    const dailySeries = useMemo(() => {
        if (!year || !month) return [];
        const daysInMonth = new Date(year, month, 0).getDate();
        const paddedMonth = String(month).padStart(2, "0");

        const byDate = new Map();
        for (let d = 1; d <= daysInMonth; d += 1) {
            const dateKey = `${year}-${paddedMonth}-${String(d).padStart(2, "0")}`;
            byDate.set(dateKey, {
                day: d,
                dateKey,
                income: 0,
                expense: 0,
                net: 0,
                cumulativeNet: 0,
            });
        }

        movements.forEach((item) => {
            const dateKey = String(item.movementDate || "").slice(0, 10);
            const entry = byDate.get(dateKey);
            if (!entry) return;

            const total = Number(item.total || 0);
            if (item.flowType === "income") {
                entry.income += total;
            } else {
                entry.expense += total;
            }
        });

        let runningBalance = 0;
        return Array.from(byDate.values()).map((entry) => {
            entry.net = entry.income - entry.expense;
            runningBalance += entry.net;
            entry.cumulativeNet = runningBalance;
            return entry;
        });
    }, [movements, year, month]);

    const maxVal = useMemo(() => {
        if (viewMode === "cumulative") {
            return Math.max(1, ...dailySeries.map((d) => Math.abs(d.cumulativeNet)));
        }
        return Math.max(1, ...dailySeries.map((d) => Math.max(d.income, d.expense)));
    }, [dailySeries, viewMode]);

    const hasAnyMovement = dailySeries.some((d) => d.income > 0 || d.expense > 0);

    return (
        <div className="card shadow-sm border-0 w-100 overflow-hidden">
            <div className="card-header d-flex flex-wrap align-items-center justify-content-between gap-2 min-w-0">
                <div className="d-flex align-items-center gap-2 min-w-0 flex-grow-1">
                    <IconChartBar size={20} className="text-primary flex-shrink-0" />
                    <h3 className="card-title mb-0 text-truncate">
                        Flujo Diario: {monthLabel} {year} ({contextLabel})
                    </h3>
                </div>

                <div className="d-flex flex-wrap align-items-center gap-2 small flex-shrink-0">
                    <div className="btn-group btn-group-sm" role="group" aria-label="Tipo de vista diaria">
                        <button type="button" className={`btn ${viewMode === "daily" ? "btn-primary" : "btn-outline-primary"}`} onClick={() => setViewMode("daily")}>
                            Ingresos / Egresos
                        </button>
                        <button type="button" className={`btn ${viewMode === "cumulative" ? "btn-primary" : "btn-outline-primary"}`} onClick={() => setViewMode("cumulative")}>
                            Saldo Acumulado
                        </button>
                    </div>

                    {viewMode === "daily" ? (
                        <div className="d-none d-sm-flex align-items-center gap-2 ms-1">
                            <span className="d-inline-flex align-items-center gap-1">
                                <span className="badge bg-success p-1" />
                                <span>Ingresos</span>
                            </span>
                            <span className="d-inline-flex align-items-center gap-1">
                                <span className="badge bg-danger p-1" />
                                <span>Egresos</span>
                            </span>
                        </div>
                    ) : (
                        <div className="d-none d-sm-flex align-items-center gap-2 ms-1">
                            <span className="d-inline-flex align-items-center gap-1">
                                <span className="badge bg-teal p-1" />
                                <span>Superávit</span>
                            </span>
                            <span className="d-inline-flex align-items-center gap-1">
                                <span className="badge bg-warning p-1" />
                                <span>Déficit</span>
                            </span>
                        </div>
                    )}

                    {onBackToAnnual && (
                        <button type="button" className="btn btn-sm btn-outline-secondary d-inline-flex align-items-center gap-1 ms-1" onClick={onBackToAnnual}>
                            <IconArrowLeft size={14} />
                            <span>Vista Anual</span>
                        </button>
                    )}
                </div>
            </div>

            <div className="card-body px-2 px-sm-3 w-100 overflow-hidden">
                {isLoading ? (
                    <div className="text-center py-5 text-muted">
                        <div className="spinner-border spinner-border-sm text-primary me-2" role="status" />
                        Cargando movimientos del mes...
                    </div>
                ) : !hasAnyMovement ? (
                    <div className="text-center py-5 text-muted small">
                        Sin ingresos ni egresos registrados durante {monthLabel} {year}.
                    </div>
                ) : (
                    <div
                        className="pt-3 w-100"
                        style={{
                            display: "grid",
                            gridTemplateColumns: `repeat(${dailySeries.length}, minmax(0, 1fr))`,
                            gap: "2px",
                            height: "230px",
                        }}
                    >
                        {dailySeries.map((item) => {
                            const isSelected = selectedDay === item.dateKey;
                            const isDimmed = selectedDay !== null && !isSelected;

                            const incomeHeight = Math.round((item.income / maxVal) * 165);
                            const expenseHeight = Math.round((item.expense / maxVal) * 165);
                            const cumulativeHeight = Math.round((Math.abs(item.cumulativeNet) / maxVal) * 165);

                            const showDayNumber = item.day === 1 || item.day === dailySeries.length || item.day % 5 === 0 || isSelected;

                            return (
                                <div
                                    key={item.day}
                                    role={onSelectDay ? "button" : undefined}
                                    tabIndex={onSelectDay ? 0 : undefined}
                                    onClick={() => onSelectDay?.(isSelected ? null : item.dateKey)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" || e.key === " ") {
                                            e.preventDefault();
                                            onSelectDay?.(isSelected ? null : item.dateKey);
                                        }
                                    }}
                                    className={`d-flex flex-column align-items-center h-100 justify-content-end overflow-hidden rounded ${isSelected ? "bg-primary-lt" : ""}`}
                                    style={{
                                        cursor: onSelectDay ? "pointer" : "default",
                                        opacity: isDimmed ? 0.45 : 1,
                                        transition: "opacity 0.2s ease, background-color 0.2s ease",
                                    }}
                                    title={viewMode === "daily" ? `Día ${item.day} (${item.dateKey})\nIngresos: ${formatCurrency(item.income)}\nEgresos: ${formatCurrency(item.expense)}` : `Día ${item.day} (${item.dateKey})\nSaldo acumulado: ${formatCurrency(item.cumulativeNet)}`}
                                >
                                    <div className="d-flex align-items-end justify-content-center w-100" style={{ height: "175px", gap: "1px" }}>
                                        {viewMode === "daily" ? (
                                            <>
                                                <div
                                                    className="bg-success rounded-top"
                                                    style={{
                                                        width: "45%",
                                                        height: `${Math.max(item.income > 0 ? 6 : 2, incomeHeight)}px`,
                                                        opacity: item.income > 0 ? 1 : 0.15,
                                                    }}
                                                />
                                                <div
                                                    className="bg-danger rounded-top"
                                                    style={{
                                                        width: "45%",
                                                        height: `${Math.max(item.expense > 0 ? 6 : 2, expenseHeight)}px`,
                                                        opacity: item.expense > 0 ? 1 : 0.15,
                                                    }}
                                                />
                                            </>
                                        ) : (
                                            <div
                                                className={`${item.cumulativeNet >= 0 ? "bg-teal" : "bg-warning"} rounded-top`}
                                                style={{
                                                    width: "65%",
                                                    height: `${Math.max(item.cumulativeNet !== 0 ? 6 : 2, cumulativeHeight)}px`,
                                                    opacity: item.cumulativeNet !== 0 ? 1 : 0.2,
                                                }}
                                            />
                                        )}
                                    </div>

                                    <span className={`mt-2 text-center w-100 ${isSelected ? "text-primary fw-bold" : "text-muted fw-medium"}`} style={{ fontSize: "0.68rem" }}>
                                        {showDayNumber ? item.day : "·"}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};
