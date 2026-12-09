import { useEffect, useState } from "react";
import { Modal } from "@/shared/components/Modal";
import { Button } from "@/shared/components/Button";

export const CloneProductModal = ({ isOpen, onClose, sourceProduct = null, branches = [], onSubmit, isSaving = false }) => {
    const [form, setForm] = useState({
        targetBranchId: "",
        name: "",
        sku: "",
        initialStock: "0",
        copyPrices: true,
        copyImages: true,
    });
    const [errors, setErrors] = useState({});

    const targetBranches = branches.filter((b) => Number(b.id) !== Number(sourceProduct?.originBranchId));

    useEffect(() => {
        if (!isOpen || !sourceProduct) return;
        setErrors({});
        const defaultTarget = targetBranches[0] ?? branches[0];
        setForm({
            targetBranchId: defaultTarget ? String(defaultTarget.id) : "",
            name: sourceProduct.name,
            sku: sourceProduct.sku ? `${sourceProduct.sku}-${defaultTarget?.code || "SUC"}` : "",
            initialStock: "0",
            copyPrices: true,
            copyImages: true,
        });
    }, [isOpen, sourceProduct]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        try {
            await onSubmit({ id: sourceProduct.id, cloneForm: form });
            onClose();
        } catch (err) {
            if (err?.response?.data?.errors) {
                setErrors(err.response.data.errors);
            }
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="md" disableClose={isSaving}>
            <Modal.Header>Clonar producto a otra sucursal</Modal.Header>

            <form onSubmit={handleSubmit}>
                <Modal.Body>
                    <div className="alert alert-info py-2 small">
                        Se creará un registro independiente basado en <strong>{sourceProduct?.name}</strong> en la sucursal destino.
                    </div>

                    <div className="row g-3">
                        <div className="col-12">
                            <label className="form-label required">Sucursal destino</label>
                            <select className={`form-select ${errors.target_branch_id ? "is-invalid" : ""}`} value={form.targetBranchId} onChange={(e) => setForm((p) => ({ ...p, targetBranchId: e.target.value }))} disabled={isSaving} required>
                                {(targetBranches.length ? targetBranches : branches).map((b) => (
                                    <option key={b.id} value={b.id}>
                                        {b.name} {b.isMain ? "(Casa Matriz)" : ""}
                                    </option>
                                ))}
                            </select>
                            {errors.target_branch_id && <div className="invalid-feedback">{errors.target_branch_id[0]}</div>}
                        </div>

                        <div className="col-12">
                            <label className="form-label required">Nombre en sucursal destino</label>
                            <input type="text" className="form-control" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} disabled={isSaving} required />
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label">Nuevo SKU</label>
                            <input type="text" className={`form-control ${errors.sku ? "is-invalid" : ""}`} value={form.sku} onChange={(e) => setForm((p) => ({ ...p, sku: e.target.value }))} disabled={isSaving} />
                            {errors.sku && <div className="invalid-feedback">{errors.sku[0]}</div>}
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label">Stock inicial en destino</label>
                            <input type="number" step="0.001" min="0" className="form-control" value={form.initialStock} onChange={(e) => setForm((p) => ({ ...p, initialStock: e.target.value }))} disabled={isSaving} />
                        </div>

                        <div className="col-12 d-flex flex-column gap-2">
                            <label className="form-check">
                                <input type="checkbox" className="form-check-input" checked={form.copyPrices} onChange={(e) => setForm((p) => ({ ...p, copyPrices: e.target.checked }))} disabled={isSaving} />
                                <span className="form-check-label">Copiar precios de venta y costo</span>
                            </label>

                            <label className="form-check">
                                <input type="checkbox" className="form-check-input" checked={form.copyImages} onChange={(e) => setForm((p) => ({ ...p, copyImages: e.target.checked }))} disabled={isSaving} />
                                <span className="form-check-label">Copiar galería de imágenes</span>
                            </label>
                        </div>
                    </div>
                </Modal.Body>

                <Modal.Footer className="justify-content-end gap-2">
                    <Button type="button" variant="outline-secondary" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant="primary" loading={isSaving}>
                        Clonar producto
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
