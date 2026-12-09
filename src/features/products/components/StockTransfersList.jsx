import { IconArrowRight, IconCheck, IconFileInvoice, IconTruckDelivery, IconX } from "@tabler/icons-react";
import { TRANSFER_STATUS_META } from "../constants/productConstants";

export const StockTransfersList = ({ transfers = [], canTransferStock = false, onConfirmReceipt, onCancelTransfer, isProcessing = false }) => {
    if (!transfers.length) {
        return <div className="text-center text-muted py-5">No existen traspasos ni envíos entre sucursales registrados aún.</div>;
    }

    return (
        <div className="row g-3">
            {transfers.map((tr) => {
                const statusMeta = TRANSFER_STATUS_META[tr.status] || {
                    label: tr.status,
                    badge: "bg-secondary-lt",
                };

                return (
                    <div key={tr.id} className="col-12 col-md-6">
                        <div className="card border h-100">
                            <div className="card-body">
                                <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                                    <div>
                                        <div className="d-flex align-items-center gap-2">
                                            <span className="fw-bold">{tr.code}</span>
                                            <span className={`badge ${statusMeta.badge}`}>{statusMeta.label}</span>
                                        </div>
                                        <div className="small fw-medium mt-1 d-flex align-items-center gap-1">
                                            <span>{tr.fromBranch?.name}</span>
                                            <IconArrowRight size={14} className="text-muted" />
                                            <span>{tr.toBranch?.name}</span>
                                        </div>
                                    </div>

                                    {tr.receiptUrl && (
                                        <a href={tr.receiptUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-secondary d-inline-flex align-items-center gap-1">
                                            <IconFileInvoice size={14} />
                                            <span>Guía</span>
                                        </a>
                                    )}
                                </div>

                                {tr.transferMode === "courier" && (
                                    <div className="bg-light rounded p-2 mb-2 small d-flex flex-wrap gap-3">
                                        <span className="d-inline-flex align-items-center gap-1">
                                            <IconTruckDelivery size={15} className="text-primary" />
                                            <strong>{tr.carrierName || "Mensajería"}</strong>
                                        </span>
                                        {tr.trackingNumber && (
                                            <span>
                                                Tracking: <strong>{tr.trackingNumber}</strong>
                                            </span>
                                        )}
                                    </div>
                                )}

                                <ul className="list-unstyled small mb-2">
                                    {tr.items.map((item) => (
                                        <li key={item.id} className="d-flex justify-content-between py-1 border-bottom">
                                            <span>{item.product?.name}</span>
                                            <span className="fw-semibold">
                                                {item.quantitySent} {item.product?.unit || ""}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                {tr.notes && <div className="text-muted small mb-2">{tr.notes}</div>}

                                {canTransferStock && tr.status === "in_transit" && (
                                    <div className="d-flex justify-content-end gap-2 mt-3 pt-2 border-top">
                                        <button type="button" className="btn btn-sm btn-outline-danger d-inline-flex align-items-center gap-1" disabled={isProcessing} onClick={() => onCancelTransfer(tr.id)}>
                                            <IconX size={14} />
                                            <span>Anular</span>
                                        </button>

                                        <button type="button" className="btn btn-sm btn-success d-inline-flex align-items-center gap-1" disabled={isProcessing} onClick={() => onConfirmReceipt(tr.id)}>
                                            <IconCheck size={14} />
                                            <span>Confirmar recepción</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
