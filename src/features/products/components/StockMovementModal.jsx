import { useEffect, useState } from "react";
import { Modal } from "@/shared/components/Modal";
import { Button } from "@/shared/components/Button";
import { INITIAL_MOVEMENT_FORM } from "../models/stockMovementModel";
import { DOCUMENT_TYPES } from "../constants/productConstants";

export const StockMovementModal = ({ isOpen, onClose, products = [], branches = [], defaultBranchId = null, defaultProduct = null, defaultType = "purchase", onSubmit, isSaving = false }) => {
    const [formData, setFormData] = useState(INITIAL_MOVEMENT_FORM);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (!isOpen) return;
        setErrors({});

        const selectedBranch = defaultBranchId || branches[0]?.id || "";
        const selectedProduct = defaultProduct || products[0] || null;
        const suggestedUnitPrice = defaultType === "sale" ? (selectedProduct?.priceSale ?? "") : (selectedProduct?.pricePurchase ?? "");

        setFormData({
            ...INITIAL_MOVEMENT_FORM,
            branchId: selectedBranch ? String(selectedBranch) : "",
            productId: selectedProduct ? String(selectedProduct.id) : "",
            movementType: defaultType,
            unitPrice: suggestedUnitPrice ? String(suggestedUnitPrice) : "",
            movementDate: new Date().toISOString().slice(0, 10),
            recordAsExpense: defaultType === "purchase",
        });
    }, [isOpen, defaultBranchId, defaultProduct, defaultType, branches, products]);

    const handleChange = (field, value) => {
        setFormData((prev) => {
            const next = { ...prev, [field]: value };
            if (field === "productId" || field === "movementType") {
                const prod = products.find((p) => Number(p.id) === Number(field === "productId" ? value : prev.productId));
                const type = field === "movementType" ? value : prev.movementType;
                if (prod) {
                    next.unitPrice = type === "sale" ? String(prod.priceSale || "") : String(prod.pricePurchase || "");
                }
            }
            return next;
        });
        if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }));
    };

    const selectedProductObj = products.find((p) => Number(p.id) === Number(formData.productId));
    const branchStock = selectedProductObj?.stocks?.find((s) => Number(s.branchId) === Number(formData.branchId));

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
            <Modal.Header>Registrar Movimiento de Inventario</Modal.Header>

            <form onSubmit={handleSubmit} className="d-flex flex-column flex-grow-1 overflow-hidden">
                <Modal.Body>
                    <div className="row g-3">
                        <div className="col-12 col-md-4">
                            <label className="form-label required">Tipo de movimiento</label>
                            <select className="form-select" value={formData.movementType} onChange={(e) => handleChange("movementType", e.target.value)} disabled={isSaving}>
                                <option value="purchase">Compra / Ingreso proveedor</option>
                                <option value="sale">Venta / Salida cliente</option>
                                <option value="adjustment">Ajuste manual (+/-)</option>
                            </select>
                        </div>

                        <div className="col-12 col-md-8">
                            <label className="form-label required">Sucursal</label>
                            <select className="form-select" value={formData.branchId} onChange={(e) => handleChange("branchId", e.target.value)} disabled={isSaving} required>
                                {branches.map((b) => (
                                    <option key={b.id} value={b.id}>
                                        {b.name} {b.isMain ? "(Casa Matriz)" : ""}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-12">
                            <label className="form-label required">Producto / Insumo</label>
                            <select className="form-select" value={formData.productId} onChange={(e) => handleChange("productId", e.target.value)} disabled={isSaving} required>
                                <option value="">Selecciona un producto...</option>
                                {products.map((p) => (
                                    <option key={p.id} value={p.id}>
                                        {p.name} {p.sku ? `(${p.sku})` : ""}
                                    </option>
                                ))}
                            </select>
                            {selectedProductObj && (
                                <div className="form-text">
                                    Stock disponible en sucursal seleccionada:{" "}
                                    <strong>
                                        {branchStock?.quantity ?? 0} {selectedProductObj.unit}
                                    </strong>
                                </div>
                            )}
                        </div>

                        <div className="col-6 col-md-4">
                            <label className="form-label required">{formData.movementType === "adjustment" ? "Cantidad (+ o -)" : "Cantidad"}</label>
                            <input type="number" step="0.001" min={formData.movementType === "adjustment" ? undefined : "0.001"} className={`form-control ${errors.quantity ? "is-invalid" : ""}`} value={formData.quantity} onChange={(e) => handleChange("quantity", e.target.value)} disabled={isSaving} required />
                            {errors.quantity && <div className="invalid-feedback">{errors.quantity[0]}</div>}
                        </div>

                        <div className="col-6 col-md-4">
                            <label className="form-label">{formData.movementType === "sale" ? "Precio unitario venta" : "Costo unitario"}</label>
                            <input type="number" step="0.01" min="0" className="form-control" value={formData.unitPrice} onChange={(e) => handleChange("unitPrice", e.target.value)} disabled={isSaving} />
                        </div>

                        <div className="col-12 col-md-4">
                            <label className="form-label">Fecha</label>
                            <input type="date" className="form-control" value={formData.movementDate} onChange={(e) => handleChange("movementDate", e.target.value)} disabled={isSaving} />
                        </div>

                        {formData.movementType === "sale" && (
                            <div className="col-12">
                                <label className="form-label">Cliente (opcional)</label>
                                <input type="text" className="form-control" value={formData.customerName} onChange={(e) => handleChange("customerName", e.target.value)} placeholder="Nombre o razón social del cliente" disabled={isSaving} />
                            </div>
                        )}

                        <div className="col-12 col-md-4">
                            <label className="form-label">Tipo documento</label>
                            <select className="form-select" value={formData.documentType} onChange={(e) => handleChange("documentType", e.target.value)} disabled={isSaving}>
                                {DOCUMENT_TYPES.map((d) => (
                                    <option key={d.value} value={d.value}>
                                        {d.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-12 col-md-4">
                            <label className="form-label">N° Boleta / Factura</label>
                            <input type="text" className="form-control" value={formData.documentNumber} onChange={(e) => handleChange("documentNumber", e.target.value)} placeholder="Ej: F-004521" disabled={isSaving} />
                        </div>

                        <div className="col-12 col-md-4">
                            <label className="form-label">Comprobante (PDF / Imagen)</label>
                            <input type="file" accept=".pdf,image/*" className="form-control" onChange={(e) => handleChange("receipt", e.target.files?.[0] || null)} disabled={isSaving} />
                        </div>

                        {formData.movementType === "purchase" && (
                            <div className="col-12">
                                <label className="form-check">
                                    <input type="checkbox" className="form-check-input" checked={formData.recordAsExpense} onChange={(e) => handleChange("recordAsExpense", e.target.checked)} disabled={isSaving} />
                                    <span className="form-check-label">
                                        Registrar automáticamente este monto en el módulo de <strong>Gastos de Empresa</strong> (para reportes financieros)
                                    </span>
                                </label>
                            </div>
                        )}

                        <div className="col-12">
                            <label className="form-label">Observaciones</label>
                            <textarea className="form-control" rows="2" value={formData.notes} onChange={(e) => handleChange("notes", e.target.value)} placeholder="Proveedor, detalle de recepción o motivo del ajuste..." disabled={isSaving} />
                        </div>
                    </div>
                </Modal.Body>

                <Modal.Footer className="justify-content-end gap-2">
                    <Button type="button" variant="outline-secondary" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant="primary" loading={isSaving}>
                        Guardar movimiento
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
