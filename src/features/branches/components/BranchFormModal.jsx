import { useEffect, useState } from "react";
import { Modal } from "@/shared/components/Modal/Modal";
import { Button } from "@/shared/components/Button";
import { createBranchModel } from "../models/branchModel";

export const BranchFormModal = ({ isOpen, onClose, initialData = null, stores = [], onSubmit, isSaving = false }) => {
    const isEditing = Boolean(initialData?.id);
    const isMainBranch = Boolean(initialData?.isMain);

    const [formData, setFormData] = useState(() => createBranchModel());
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (isOpen) {
            const base = createBranchModel(initialData || {});
            // Si hay tiendas internas y no tiene storeId asignado, preselecciona la primera
            if (!base.storeId && stores.length > 0) {
                base.storeId = stores[0].id;
            }
            setFormData(base);
            setErrors({});
        }
    }, [isOpen, initialData, stores]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: null }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        try {
            await onSubmit(formData);
            onClose();
        } catch (err) {
            const validationErrors = err?.response?.data?.errors;
            if (validationErrors) {
                setErrors(validationErrors);
            }
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="lg" disableClose={isSaving}>
            <Modal.Header>{isEditing ? (isMainBranch ? "Editar Casa Matriz" : "Editar Sucursal") : "Nueva Sucursal"}</Modal.Header>

            <form onSubmit={handleSubmit} noValidate>
                <Modal.Body>
                    {isMainBranch && (
                        <div className="alert alert-azure border-0 mb-3 py-2 small">
                            Esta es la <strong>Casa Matriz</strong> de la empresa. Su condición de sede principal y estado activo están protegidos por el sistema.
                        </div>
                    )}

                    <div className="row g-3">
                        <div className="col-12 col-md-4">
                            <label className="form-label">Código Interno</label>
                            <input type="text" name="code" className={`form-control text-uppercase ${errors.code ? "is-invalid" : ""}`} value={formData.code} onChange={handleChange} placeholder={isEditing ? "CM-01" : "Auto (ej. SUC-02)"} disabled={isSaving} />
                            {errors.code && <div className="invalid-feedback">{errors.code[0]}</div>}
                        </div>

                        <div className="col-12 col-md-8">
                            <label className="form-label required">Nombre de la Sucursal</label>
                            <input type="text" name="name" className={`form-control ${errors.name ? "is-invalid" : ""}`} value={formData.name} onChange={handleChange} placeholder="Ej. Sucursal Centro, Bodega Norte..." disabled={isSaving} required />
                            {errors.name && <div className="invalid-feedback">{errors.name[0]}</div>}
                        </div>

                        {stores.length > 1 && (
                            <div className="col-12">
                                <label className="form-label">Tienda / Marca Asociada</label>
                                <select name="storeId" className="form-select" value={formData.storeId || ""} onChange={handleChange} disabled={isSaving}>
                                    {stores.map((s) => (
                                        <option key={s.id} value={s.id}>
                                            {s.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}

                        <div className="col-12 col-md-6">
                            <label className="form-label">Ciudad / Comuna</label>
                            <input type="text" name="city" className={`form-control ${errors.city ? "is-invalid" : ""}`} value={formData.city} onChange={handleChange} placeholder="Ej. Coquimbo, La Serena, Santiago..." disabled={isSaving} />
                            {errors.city && <div className="invalid-feedback">{errors.city[0]}</div>}
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label">Teléfono de Contacto</label>
                            <input type="text" name="phone" className={`form-control ${errors.phone ? "is-invalid" : ""}`} value={formData.phone} onChange={handleChange} placeholder="+56 9 1234 5678" disabled={isSaving} />
                            {errors.phone && <div className="invalid-feedback">{errors.phone[0]}</div>}
                        </div>

                        <div className="col-12">
                            <label className="form-label">Dirección Física</label>
                            <input type="text" name="address" className={`form-control ${errors.address ? "is-invalid" : ""}`} value={formData.address} onChange={handleChange} placeholder="Calle, número, local u oficina" disabled={isSaving} />
                            {errors.address && <div className="invalid-feedback">{errors.address[0]}</div>}
                        </div>

                        <div className="col-12">
                            <label className="form-label">Enlace Google Maps (Opcional)</label>
                            <input type="url" name="maps" className={`form-control ${errors.maps ? "is-invalid" : ""}`} value={formData.maps} onChange={handleChange} placeholder="https://maps.google.com/..." disabled={isSaving} />
                            {errors.maps && <div className="invalid-feedback">{errors.maps[0]}</div>}
                        </div>

                        <div className="col-12">
                            <label className="form-label">Descripción / Notas Operativas</label>
                            <textarea name="description" rows="2" className={`form-control ${errors.description ? "is-invalid" : ""}`} value={formData.description} onChange={handleChange} placeholder="Horarios de atención, referencia de ubicación o uso interno" disabled={isSaving} />
                            {errors.description && <div className="invalid-feedback">{errors.description[0]}</div>}
                        </div>

                        {isEditing && !isMainBranch && (
                            <div className="col-12">
                                <label className="form-check form-switch cursor-pointer">
                                    <input type="checkbox" name="status" className="form-check-input" checked={formData.status} onChange={handleChange} disabled={isSaving} />
                                    <span className="form-check-label">Sucursal operativa (activa)</span>
                                </label>
                            </div>
                        )}
                    </div>
                </Modal.Body>

                <Modal.Footer className="justify-content-end gap-2">
                    <Button type="button" variant="outline-secondary" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant="primary" loading={isSaving}>
                        {isEditing ? "Guardar Cambios" : "Crear Sucursal"}
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
