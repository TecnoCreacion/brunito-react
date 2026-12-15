import { useState } from "react";
import { IconChartBar } from "@tabler/icons-react";

const formatCurrency = (amount) => new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(amount || 0);

export const AnnualPerformanceChart = ({
    data = [], // Contenido
    year,
    selectedMonth = 0,
    onSelectMonth = null,
    selectedCompanyId = null,
    hasCompanies = false,
    companyName = "Empresa",
    isLoading = false,
}) => {
    const [chartMode, setChartMode] = useState("cashflow"); // "cashflow" (Ingresos vs Egresos) | "context" (Personal vs Empresa)
    const safeData = Array.isArray(data) ? data : [];

    const isCompanyContext = selectedCompanyId !== null;
    const effectiveMode = !hasCompanies ? "cashflow" : chartMode;

    const getMonthValues = (item) => {
        if (effectiveMode === "cashflow") {
            return {
                primary: isCompanyContext ? item.companyIncome || 0 : item.personalIncome || 0,
                secondary: isCompanyContext ? item.companyExpense || 0 : item.personalExpense || 0,
                net: isCompanyContext ? item.companyNet || 0 : item.personalNet || 0,
            };
        }

        return {
            primary: item.personalNet || 0,
            secondary: item.companyNet || 0,
            net: (item.personalNet || 0) + (item.companyNet || 0),
        };
    };

    const maxVal = Math.max(
        1,
        ...safeData.map((m) => {
            const vals = getMonthValues(m);
            return Math.max(Math.abs(vals.primary), Math.abs(vals.secondary));
        }),
    );

    const legendConfig =
        effectiveMode === "cashflow"
            ? {
                  title: `Rendimiento Anual: Ingresos vs. Egresos (${year})`,
                  primaryLabel: "Ingresos",
                  primaryBadge: "bg-success",
                  secondaryLabel: "Egresos",
                  secondaryBadge: "bg-danger",
              }
            : {
                  title: `Balance Neto Anual: Personal vs. ${companyName} (${year})`,
                  primaryLabel: "Balance Personal",
                  primaryBadge: "bg-primary",
                  secondaryLabel: `Balance ${companyName}`,
                  secondaryBadge: "bg-teal",
              };

    return (
        <div className="card shadow-sm border-0 w-100 overflow-hidden">
            <div className="card-header d-flex flex-wrap align-items-center justify-content-between gap-2 min-w-0">
                <div className="d-flex align-items-center gap-2 min-w-0 flex-grow-1">
                    <IconChartBar size={20} className="text-primary flex-shrink-0" />
                    <h3 className="card-title mb-0 text-truncate">{legendConfig.title}</h3>
                </div>

                <div className="d-flex flex-wrap align-items-center gap-3 small flex-shrink-0">
                    {hasCompanies && (
                        <div className="btn-group btn-group-sm" role="group" aria-label="Modo de gráfico">
                            <button type="button" className={`btn ${effectiveMode === "cashflow" ? "btn-primary" : "btn-outline-primary"}`} onClick={() => setChartMode("cashflow")}>
                                Ingresos / Egresos
                            </button>
                            <button type="button" className={`btn ${effectiveMode === "context" ? "btn-teal" : "btn-outline-teal"}`} onClick={() => setChartMode("context")}>
                                Personal vs Empresa
                            </button>
                        </div>
                    )}

                    <span className="d-inline-flex align-items-center gap-1">
                        <span className={`badge ${legendConfig.primaryBadge} p-1`} />
                        <span>{legendConfig.primaryLabel}</span>
                    </span>
                    <span className="d-inline-flex align-items-center gap-1">
                        <span className={`badge ${legendConfig.secondaryBadge} p-1`} />
                        <span>{legendConfig.secondaryLabel}</span>
                    </span>
                </div>
            </div>

            <div className="card-body px-2 px-sm-3 w-100 overflow-hidden">
                {isLoading ? (
                    <div className="text-center py-5 text-muted">
                        <div className="spinner-border spinner-border-sm text-primary me-2" role="status" />
                        Calculando rendimiento anual...
                    </div>
                ) : safeData.length === 0 ? (
                    <div className="text-center py-5 text-muted small">Sin datos anuales disponibles para {year}.</div>
                ) : (
                    <div
                        className="pt-3 w-100"
                        style={{
                            display: "grid",
                            gridTemplateColumns: `repeat(${safeData.length}, minmax(0, 1fr))`,
                            gap: "2px",
                            height: "230px",
                        }}
                    >
                        {safeData.map((item) => {
                            const vals = getMonthValues(item);
                            const primaryHeight = Math.round((Math.abs(vals.primary) / maxVal) * 165);
                            const secondaryHeight = Math.round((Math.abs(vals.secondary) / maxVal) * 165);
                            const isSelected = selectedMonth === item.month;
                            const isDimmed = selectedMonth !== 0 && !isSelected;

                            return (
                                <div
                                    key={item.month}
                                    role={onSelectMonth ? "button" : undefined}
                                    tabIndex={onSelectMonth ? 0 : undefined}
                                    onClick={() => onSelectMonth?.(isSelected ? 0 : item.month)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" || e.key === " ") {
                                            e.preventDefault();
                                            onSelectMonth?.(isSelected ? 0 : item.month);
                                        }
                                    }}
                                    className={`d-flex flex-column align-items-center h-100 justify-content-end overflow-hidden rounded px-1 ${isSelected ? "bg-primary-lt" : ""}`}
                                    style={{
                                        cursor: onSelectMonth ? "pointer" : "default",
                                        opacity: isDimmed ? 0.45 : 1,
                                        transition: "opacity 0.2s ease, background-color 0.2s ease",
                                    }}
                                >
                                    <div className="d-flex align-items-end justify-content-center w-100" style={{ height: "175px", gap: "2px" }}>
                                        <div
                                            className={`${vals.primary < 0 ? "bg-warning" : legendConfig.primaryBadge} rounded-top`}
                                            style={{
                                                width: "42%",
                                                height: `${Math.max(vals.primary !== 0 ? 6 : 2, primaryHeight)}px`,
                                                opacity: vals.primary !== 0 ? 1 : 0.2,
                                            }}
                                            title={`${item.label} - ${legendConfig.primaryLabel}: ${formatCurrency(vals.primary)}`}
                                        />

                                        <div
                                            className={`${vals.secondary < 0 ? "bg-warning" : legendConfig.secondaryBadge} rounded-top`}
                                            style={{
                                                width: "42%",
                                                height: `${Math.max(vals.secondary !== 0 ? 6 : 2, secondaryHeight)}px`,
                                                opacity: vals.secondary !== 0 ? 1 : 0.2,
                                            }}
                                            title={`${item.label} - ${legendConfig.secondaryLabel}: ${formatCurrency(vals.secondary)}`}
                                        />
                                    </div>

                                    <span className={`mt-2 text-center w-100 text-truncate ${isSelected ? "text-primary fw-bold" : "text-muted fw-medium"}`} style={{ fontSize: "0.7rem" }}>
                                        <span className="d-none d-sm-inline">{item.label}</span>
                                        <span className="d-inline d-sm-none">{String(item.label || "").charAt(0)}</span>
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
