import { useEffect, useState } from "react";
import { Modal } from "@/shared/components/Modal";
import { Button } from "@/shared/components/Button";
import { IconPlus, IconTrash } from "@tabler/icons-react";
import { INITIAL_TRANSFER_FORM } from "../models/stockTransferModel";
import { TRANSFER_MODES } from "../constants/productConstants";

export const StockTransferModal = ({ isOpen, onClose, products = [], branches = [], defaultFromBranchId = null, onSubmit, isSaving = false }) => {
    const [formData, setFormData] = useState(INITIAL_TRANSFER_FORM);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (!isOpen) return;
        setErrors({});
        const origin = branches.find((b) => Number(b.id) === Number(defaultFromBranchId)) ?? branches[0];
        const dest = branches.find((b) => Number(b.id) !== Number(origin?.id)) ?? branches[1] ?? origin;

        setFormData({
            ...INITIAL_TRANSFER_FORM,
            fromBranchId: origin ? String(origin.id) : "",
            toBranchId: dest ? String(dest.id) : "",
            items: [{ productId: products[0] ? String(products[0].id) : "", quantity: "1" }],
        });
    }, [isOpen, branches, products, defaultFromBranchId]);

    const handleItemChange = (index, field, value) => {
        setFormData((prev) => ({
            ...prev,
            items: prev.items.map((item, idx) => (idx === index ? { ...item, [field]: value } : item)),
        }));
    };

    const handleAddItem = () => {
        setFormData((prev) => ({
            ...prev,
            items: [...prev.items, { productId: "", quantity: "1" }],
        }));
    };

    const handleRemoveItem = (index) => {
        setFormData((prev) => ({
            ...prev,
            items: prev.items.filter((_, idx) => idx !== index),
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        try {
            await onSubmit(formData);
            onClose();
        } catch (err) {
            if (err?.response?.data?.errors) {
                setErrors(err.response.data.errors);
            }
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="lg" scrollable disableClose={isSaving}>
            <Modal.Header>Traspaso / Envío entre Sucursales</Modal.Header>

            <form onSubmit={handleSubmit} className="d-flex flex-column flex-grow-1 overflow-hidden">
                <Modal.Body>
                    <div className="row g-3">
                        <div className="col-12 col-md-6">
                            <label className="form-label required">Sucursal Origen</label>
                            <select className="form-select" value={formData.fromBranchId} onChange={(e) => setFormData((p) => ({ ...p, fromBranchId: e.target.value }))} disabled={isSaving} required>
                                {branches.map((b) => (
                                    <option key={b.id} value={b.id}>
                                        {b.name} {b.isMain ? "(Casa Matriz)" : ""}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label required">Sucursal Destino</label>
                            <select className={`form-select ${errors.to_branch_id ? "is-invalid" : ""}`} value={formData.toBranchId} onChange={(e) => setFormData((p) => ({ ...p, toBranchId: e.target.value }))} disabled={isSaving} required>
                                {branches.map((b) => (
                                    <option key={b.id} value={b.id}>
                                        {b.name} {b.isMain ? "(Casa Matriz)" : ""}
                                    </option>
                                ))}
                            </select>
                            {errors.to_branch_id && <div className="invalid-feedback">{errors.to_branch_id[0]}</div>}
                        </div>

                        <div className="col-12">
                            <label className="form-label required">Modalidad de traslado</label>
                            <select className="form-select" value={formData.transferMode} onChange={(e) => setFormData((p) => ({ ...p, transferMode: e.target.value }))} disabled={isSaving}>
                                {TRANSFER_MODES.map((m) => (
                                    <option key={m.value} value={m.value}>
                                        {m.label}
                                    </option>
                                ))}
                            </select>
                            <div className="form-text">{formData.transferMode === "immediate" ? "Descuenta del origen y acredita inmediatamente en destino." : "Descuenta del origen y deja el envío En Tránsito hasta que la sucursal destino confirme recepción."}</div>
                        </div>

                        {formData.transferMode === "courier" && (
                            <>
                                <div className="col-12 col-md-4">
                                    <label className="form-label required">Empresa mensajería</label>
                                    <input type="text" className="form-control" value={formData.carrierName} onChange={(e) => setFormData((p) => ({ ...p, carrierName: e.target.value }))} placeholder="Ej: Starken, Chilexpress, Blue" disabled={isSaving} required />
                                </div>

                                <div className="col-12 col-md-4">
                                    <label className="form-label">N° Seguimiento / OT</label>
                                    <input type="text" className="form-control" value={formData.trackingNumber} onChange={(e) => setFormData((p) => ({ ...p, trackingNumber: e.target.value }))} placeholder="Ej: 998123456" disabled={isSaving} />
                                </div>

                                <div className="col-12 col-md-4">
                                    <label className="form-label">Costo de envío</label>
                                    <input type="number" step="0.01" min="0" className="form-control" value={formData.shippingCost} onChange={(e) => setFormData((p) => ({ ...p, shippingCost: e.target.value }))} disabled={isSaving} />
                                </div>
                            </>
                        )}

                        {/* Ítems a trasladar */}
                        <div className="col-12">
                            <div className="d-flex justify-content-between align-items-center mb-2">
                                <label className="form-label mb-0 required">Productos incluidos en el envío</label>
                                <button type="button" className="btn btn-sm btn-outline-primary d-inline-flex align-items-center gap-1" onClick={handleAddItem} disabled={isSaving}>
                                    <IconPlus size={14} />
                                    <span>Agregar fila</span>
                                </button>
                            </div>

                            <div className="d-flex flex-column gap-2">
                                {formData.items.map((item, idx) => {
                                    const prod = products.find((p) => Number(p.id) === Number(item.productId));
                                    const originStock = prod?.stocks?.find((s) => Number(s.branchId) === Number(formData.fromBranchId));

                                    return (
                                        <div key={idx} className="row g-2 align-items-center">
                                            <div className="col-7 col-md-8">
                                                <select className="form-select" value={item.productId} onChange={(e) => handleItemChange(idx, "productId", e.target.value)} disabled={isSaving} required>
                                                    <option value="">Seleccionar producto...</option>
                                                    {products.map((p) => (
                                                        <option key={p.id} value={p.id}>
                                                            {p.name} {p.sku ? `(${p.sku})` : ""}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            <div className="col-3 col-md-3">
                                                <input type="number" step="0.001" min="0.001" className="form-control" value={item.quantity} onChange={(e) => handleItemChange(idx, "quantity", e.target.value)} placeholder="Cant." title={originStock ? `Disponible: ${originStock.quantity}` : undefined} disabled={isSaving} required />
                                            </div>

                                            <div className="col-2 col-md-1 text-end">
                                                {formData.items.length > 1 && (
                                                    <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => handleRemoveItem(idx)} disabled={isSaving}>
                                                        <IconTrash size={14} />
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label">Comprobante / Guía de envío (opcional)</label>
                            <input type="file" accept=".pdf,image/*" className="form-control" onChange={(e) => setFormData((p) => ({ ...p, receipt: e.target.files?.[0] || null }))} disabled={isSaving} />
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label">Notas del traslado</label>
                            <input type="text" className="form-control" value={formData.notes} onChange={(e) => setFormData((p) => ({ ...p, notes: e.target.value }))} placeholder="Detalle del paquete, destinatario o referencia..." disabled={isSaving} />
                        </div>
                    </div>
                </Modal.Body>

                <Modal.Footer className="justify-content-end gap-2">
                    <Button type="button" variant="outline-secondary" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant="primary" loading={isSaving}>
                        {formData.transferMode === "immediate" ? "Ejecutar traspaso" : "Despachar envío"}
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
