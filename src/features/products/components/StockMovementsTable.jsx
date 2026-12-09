import { IconFileInvoice, IconExternalLink } from "@tabler/icons-react";
import { MOVEMENT_TYPE_META } from "../constants/productConstants";

const formatCurrency = (val, currency = "CLP") => (val === null || val === undefined ? "—" : new Intl.NumberFormat("es-CL", { style: "currency", currency, maximumFractionDigits: 0 }).format(val));

export const StockMovementsTable = ({ movements = [] }) => {
    if (!movements.length) {
        return <div className="text-center text-muted py-5">No hay movimientos registrados para los filtros seleccionados.</div>;
    }

    return (
        <div className="table-responsive">
            <table className="table table-vcenter card-table">
                <thead>
                    <tr>
                        <th>Fecha</th>
                        <th>Tipo</th>
                        <th>Producto</th>
                        <th>Sucursal</th>
                        <th className="text-end">Cantidad</th>
                        <th className="text-end">Stock</th>
                        <th className="text-end">Total</th>
                        <th>Comprobante</th>
                    </tr>
                </thead>
                <tbody>
                    {movements.map((mov) => {
                        const meta = MOVEMENT_TYPE_META[mov.movementType] || {
                            label: mov.movementType,
                            badge: "bg-secondary-lt",
                        };

                        return (
                            <tr key={mov.id}>
                                <td className="text-muted small text-nowrap">{mov.movementDate}</td>
                                <td>
                                    <span className={`badge ${meta.badge}`}>{meta.label}</span>
                                </td>
                                <td>
                                    <div className="fw-medium">{mov.product?.name || "—"}</div>
                                    {mov.notes && (
                                        <div className="text-muted small text-truncate" style={{ maxWidth: "240px" }}>
                                            {mov.notes}
                                        </div>
                                    )}
                                </td>
                                <td className="small">{mov.branch?.name || "—"}</td>
                                <td className={`text-end fw-semibold ${mov.quantity >= 0 ? "text-success" : "text-danger"}`}>
                                    {mov.quantity > 0 ? `+${mov.quantity}` : mov.quantity} {mov.product?.unit || ""}
                                </td>
                                <td className="text-end text-muted small">
                                    {mov.stockBefore} → <strong>{mov.stockAfter}</strong>
                                </td>
                                <td className="text-end small">{formatCurrency(mov.totalAmount, mov.currency)}</td>
                                <td>
                                    {mov.receiptUrl ? (
                                        <a href={mov.receiptUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-primary d-inline-flex align-items-center gap-1">
                                            <IconFileInvoice size={14} />
                                            <span>{mov.documentNumber || "Ver archivo"}</span>
                                            <IconExternalLink size={12} />
                                        </a>
                                    ) : mov.documentNumber ? (
                                        <span className="badge bg-azure-lt">{mov.documentNumber}</span>
                                    ) : (
                                        <span className="text-muted small">—</span>
                                    )}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};
