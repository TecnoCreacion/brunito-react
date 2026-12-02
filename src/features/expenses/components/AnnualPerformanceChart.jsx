import { IconChartBar } from "@tabler/icons-react";

const formatCurrency = (amount) => new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(amount || 0);

export const AnnualPerformanceChart = ({ data = [], year, hasCompanies = false, companyName = "Empresa", isLoading = false }) => {
    const maxVal = Math.max(1, ...data.map((m) => Math.max(m.personalTotal || 0, hasCompanies ? m.companyTotal || 0 : 0)));

    return (
        <div className="card shadow-sm border-0 mb-4">
            <div className="card-header d-flex flex-wrap align-items-center justify-content-between gap-2">
                <div className="d-flex align-items-center gap-2">
                    <IconChartBar size={20} className="text-primary" />
                    <h3 className="card-title mb-0">Rendimiento Anual de Gastos ({year})</h3>
                </div>

                <div className="d-flex align-items-center gap-3 small">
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

            <div className="card-body">
                {isLoading ? (
                    <div className="text-center py-5 text-muted">
                        <div className="spinner-border spinner-border-sm text-primary me-2" role="status" />
                        Calculando rendimiento anual...
                    </div>
                ) : (
                    <div className="d-flex align-items-end justify-content-between gap-2 pt-3" style={{ height: "230px" }}>
                        {data.map((item) => {
                            const personalHeight = Math.round((item.personalTotal / maxVal) * 165);
                            const companyHeight = hasCompanies ? Math.round((item.companyTotal / maxVal) * 165) : 0;

                            return (
                                <div key={item.month} className="d-flex flex-column align-items-center flex-fill h-100 justify-content-end">
                                    <div className="d-flex align-items-end justify-content-center gap-1 w-100" style={{ height: "175px" }}>
                                        <div
                                            className="bg-primary rounded-top transition-all"
                                            style={{
                                                width: hasCompanies ? "38%" : "55%",
                                                height: `${Math.max(item.personalTotal > 0 ? 6 : 2, personalHeight)}px`,
                                                opacity: item.personalTotal > 0 ? 1 : 0.2,
                                            }}
                                            title={`${item.label} - Personal: ${formatCurrency(item.personalTotal)}`}
                                        />

                                        {hasCompanies && (
                                            <div
                                                className="bg-teal rounded-top transition-all"
                                                style={{
                                                    width: "38%",
                                                    height: `${Math.max(item.companyTotal > 0 ? 6 : 2, companyHeight)}px`,
                                                    opacity: item.companyTotal > 0 ? 1 : 0.2,
                                                }}
                                                title={`${item.label} - ${companyName}: ${formatCurrency(item.companyTotal)}`}
                                            />
                                        )}
                                    </div>

                                    <span className="text-muted small fw-medium mt-2">{item.label}</span>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};
