import { IconChartLine } from "@tabler/icons-react";
import { DEBT_DIRECTIONS } from "../constants/debtConstants";

const formatCurrency = (val, currency = "CLP") =>
    new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency,
        maximumFractionDigits: currency === "CLP" ? 0 : 2,
    }).format(val || 0);

const formatShortDate = (isoString) => {
    if (!isoString) return "";
    const d = new Date(String(isoString).replace(" ", "T"));
    if (Number.isNaN(d.getTime())) return String(isoString).slice(0, 10);
    return d.toLocaleDateString("es-CL", { day: "2-digit", month: "2-digit" });
};

export const DebtHistoryChart = ({ history = [], currency = "CLP", direction = DEBT_DIRECTIONS.PAYABLE }) => {
    const isReceivable = direction === DEBT_DIRECTIONS.RECEIVABLE;

    // El backend devuelve orderByDesc('created_at'), invertimos para graficar cronológicamente de izquierda a derecha
    const chronological = [...history].reverse();

    if (chronological.length === 0) {
        return <div className="text-center py-4 text-muted small">Aún no hay suficientes registros para graficar la evolución.</div>;
    }

    const totalLabel = isReceivable ? "Total por cobrar" : "Total deuda";
    const paidLabel = isReceivable ? "Total cobrado" : "Total pagado";
    const totalColor = isReceivable ? "#0ca678" : "#d63939"; // teal / danger
    const paidColor = "#2fb344"; // success

    const maxVal = Math.max(1, ...chronological.map((h) => Math.max(Number(h.newTotal ?? h.previousTotal ?? 0), Number(h.newPaidAmount ?? 0))));

    // Dimensiones internas del SVG (escala responsiva via viewBox)
    const width = 640;
    const height = 220;
    const padLeft = 58;
    const padRight = 24;
    const padTop = 20;
    const padBottom = 34;
    const chartW = width - padLeft - padRight;
    const chartH = height - padTop - padBottom;

    const getX = (index) => {
        if (chronological.length === 1) return padLeft + chartW / 2;
        return padLeft + (index / (chronological.length - 1)) * chartW;
    };

    const getY = (val) => {
        const ratio = Math.max(0, Number(val || 0)) / maxVal;
        return padTop + chartH - ratio * chartH;
    };

    const points = chronological.map((item, idx) => ({
        x: getX(idx),
        yTotal: getY(item.newTotal ?? item.previousTotal ?? 0),
        yPaid: getY(item.newPaidAmount ?? 0),
        totalVal: Number(item.newTotal ?? item.previousTotal ?? 0),
        paidVal: Number(item.newPaidAmount ?? 0),
        label: formatShortDate(item.createdAt),
        description: item.description,
    }));

    const totalLinePath = points.map((p) => `${p.x},${p.yTotal}`).join(" ");
    const paidLinePath = points.map((p) => `${p.x},${p.yPaid}`).join(" ");

    const yTicks = [0, 0.5, 1].map((t) => ({
        value: Math.round(maxVal * t),
        y: getY(maxVal * t),
    }));

    return (
        <div className="card border shadow-none mb-3">
            <div className="card-header py-2 d-flex flex-wrap align-items-center justify-content-between gap-2">
                <div className="d-flex align-items-center gap-2">
                    <IconChartLine size={18} className="text-primary" />
                    <h4 className="card-title small mb-0">
                        Evolución: {totalLabel} vs. {paidLabel}
                    </h4>
                </div>
                <div className="d-flex align-items-center gap-3 small">
                    <span className="d-inline-flex align-items-center gap-1">
                        <span className="badge p-1" style={{ backgroundColor: totalColor }} />
                        <span>{totalLabel}</span>
                    </span>
                    <span className="d-inline-flex align-items-center gap-1">
                        <span className="badge p-1" style={{ backgroundColor: paidColor }} />
                        <span>{paidLabel}</span>
                    </span>
                </div>
            </div>

            <div className="card-body py-2 px-2">
                <svg viewBox={`0 0 ${width} ${height}`} className="w-100" style={{ height: "220px", overflow: "visible" }} role="img" aria-label="Gráfico de evolución de deuda y pagos">
                    {/* Líneas guía horizontales */}
                    {yTicks.map((tick) => (
                        <g key={tick.value}>
                            <line x1={padLeft} y1={tick.y} x2={width - padRight} y2={tick.y} stroke="#e9ecef" strokeDasharray="4 4" />
                            <text x={padLeft - 8} y={tick.y + 4} textAnchor="end" fontSize="10" fill="#6c757d">
                                {formatCurrency(tick.value, currency)}
                            </text>
                        </g>
                    ))}

                    {/* Líneas de tendencia */}
                    {points.length > 1 && (
                        <>
                            <polyline fill="none" stroke={totalColor} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" points={totalLinePath} />
                            <polyline fill="none" stroke={paidColor} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" points={paidLinePath} />
                        </>
                    )}

                    {/* Puntos e interacción con tooltip nativo */}
                    {points.map((p, idx) => (
                        <g key={idx}>
                            <circle cx={p.x} cy={p.yTotal} r="4.5" fill={totalColor} stroke="#fff" strokeWidth="1.5">
                                <title>{`${p.label} · ${totalLabel}: ${formatCurrency(p.totalVal, currency)}\n${p.description}`}</title>
                            </circle>
                            <circle cx={p.x} cy={p.yPaid} r="4.5" fill={paidColor} stroke="#fff" strokeWidth="1.5">
                                <title>{`${p.label} · ${paidLabel}: ${formatCurrency(p.paidVal, currency)}\n${p.description}`}</title>
                            </circle>

                            {/* Etiquetas eje X (evita encimar si hay muchos puntos) */}
                            {(points.length <= 8 || idx === 0 || idx === points.length - 1 || idx % Math.ceil(points.length / 6) === 0) && (
                                <text x={p.x} y={height - 10} textAnchor="middle" fontSize="10" fill="#6c757d">
                                    {p.label}
                                </text>
                            )}
                        </g>
                    ))}
                </svg>
            </div>
        </div>
    );
};
