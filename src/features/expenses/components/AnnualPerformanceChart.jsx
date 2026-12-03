import { IconChartBar } from "@tabler/icons-react";

const formatCurrency = (amount) => new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(amount || 0);

export const AnnualPerformanceChart = ({ data = [], year, hasCompanies = false, companyName = "Empresa", isLoading = false }) => {
    const safeData = Array.isArray(data) ? data : [];
    const maxVal = Math.max(1, ...safeData.map((m) => Math.max(m.personalTotal || 0, hasCompanies ? m.companyTotal || 0 : 0)));

    return (
        <div className="card shadow-sm border-0 mb-4 w-100 overflow-hidden">
            <div className="card-header d-flex flex-wrap align-items-center justify-content-between gap-2 min-w-0">
                <div className="d-flex align-items-center gap-2 min-w-0 flex-grow-1">
                    <IconChartBar size={20} className="text-primary flex-shrink-0" />
                    <h3 className="card-title mb-0 text-truncate">Rendimiento Anual de Gastos ({year})</h3>
                </div>

                <div className="d-flex align-items-center gap-3 small flex-shrink-0">
                    <span className="d-inline-flex align-items-center gap-1">
                        <span className="badge bg-primary p-1" />
                        <span>Personal</span>
                    </span>
                    {hasCompanies && (
                        <span className="d-inline-flex align-items-center gap-1">
                            <span className="badge bg-teal p-1" />
                            <span>{companyName}</span>
                        </span>
                    )}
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
                            const personalHeight = Math.round(((item.personalTotal || 0) / maxVal) * 165);
                            const companyHeight = hasCompanies ? Math.round(((item.companyTotal || 0) / maxVal) * 165) : 0;

                            return (
                                <div key={item.month} className="d-flex flex-column align-items-center h-100 justify-content-end overflow-hidden">
                                    <div className="d-flex align-items-end justify-content-center w-100" style={{ height: "175px", gap: "2px" }}>
                                        <div
                                            className="bg-primary rounded-top"
                                            style={{
                                                width: hasCompanies ? "42%" : "55%",
                                                height: `${Math.max((item.personalTotal || 0) > 0 ? 6 : 2, personalHeight)}px`,
                                                opacity: (item.personalTotal || 0) > 0 ? 1 : 0.2,
                                            }}
                                            title={`${item.label} - Personal: ${formatCurrency(item.personalTotal)}`}
                                        />

                                        {hasCompanies && (
                                            <div
                                                className="bg-teal rounded-top"
                                                style={{
                                                    width: "42%",
                                                    height: `${Math.max((item.companyTotal || 0) > 0 ? 6 : 2, companyHeight)}px`,
                                                    opacity: (item.companyTotal || 0) > 0 ? 1 : 0.2,
                                                }}
                                                title={`${item.label} - ${companyName}: ${formatCurrency(item.companyTotal)}`}
                                            />
                                        )}
                                    </div>

                                    <span className="text-muted fw-medium mt-2 text-center w-100 text-truncate" style={{ fontSize: "0.7rem" }}>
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
