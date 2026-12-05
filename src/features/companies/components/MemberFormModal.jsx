import { useEffect, useState } from "react";
import { Modal } from "@/shared/components/Modal/Modal";
import { Button } from "@/shared/components/Button";
import { createCompanyMemberModel } from "../models/companyMemberModel";

export const MemberFormModal = ({ isOpen, onClose, initialData = null, positions = [], onSubmit, isSaving = false }) => {
    const isEditing = Boolean(initialData?.id);
    const availablePositions = positions.filter((p) => !p.isSystem && p.status);

    const [formData, setFormData] = useState(() => createCompanyMemberModel());
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (isOpen) {
            const base = createCompanyMemberModel(initialData || {});
            if (!base.companyPositionId && availablePositions.length > 0) {
                base.companyPositionId = availablePositions[0].id;
            }
            setFormData(base);
            setErrors({});
        }
    }, [isOpen, initialData]);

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
        <Modal isOpen={isOpen} onClose={onClose} size="md" disableClose={isSaving}>
            <Modal.Header>{isEditing ? `Editar Miembro: ${formData.name}` : "Agregar Miembro a la Empresa"}</Modal.Header>

            <form onSubmit={handleSubmit} noValidate>
                <Modal.Body>
                    <div className="mb-3">
                        <label className="form-label required">Correo electrónico del usuario</label>
                        <input type="email" name="email" className={`form-control ${errors.email ? "is-invalid" : ""}`} value={formData.email} onChange={handleChange} placeholder="usuario@ejemplo.com" disabled={isEditing || isSaving} required={!isEditing} />
                        {errors.email && <div className="invalid-feedback">{errors.email[0]}</div>}
                        {!isEditing && <small className="text-muted">El usuario debe tener una cuenta registrada en BrunOS.</small>}
                    </div>

                    <div className="mb-3">
                        <label className="form-label required">Cargo en la empresa</label>
                        <select name="companyPositionId" className={`form-select ${errors.company_position_id ? "is-invalid" : ""}`} value={formData.companyPositionId ?? ""} onChange={handleChange} disabled={isSaving} required>
                            <option value="" disabled>
                                Selecciona un cargo...
                            </option>
                            {availablePositions.map((pos) => (
                                <option key={pos.id} value={pos.id}>
                                    {pos.name}
                                </option>
                            ))}
                        </select>
                        {errors.company_position_id && <div className="invalid-feedback">{errors.company_position_id[0]}</div>}
                        {availablePositions.length === 0 && <small className="text-warning d-block mt-1">Primero crea al menos un cargo personalizado en la pestaña "Cargos y Permisos".</small>}
                    </div>

                    {isEditing && initialData?.id && !initialData?.isPending && (
                        <div className="mb-3">
                            <label className="form-check form-switch">
                                <input className="form-check-input" type="checkbox" checked={Boolean(formData.isActive)} onChange={(e) => handleChange("isActive", e.target.checked)} disabled={isSaving} />
                                <span className="form-check-label">Acceso activo a la empresa</span>
                            </label>
                        </div>
                    )}
                </Modal.Body>

                <Modal.Footer className="justify-content-end gap-2">
                    <Button type="button" variant="outline-secondary" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant="primary" loading={isSaving} disabled={!formData.companyPositionId}>
                        {isEditing ? "Guardar Cambios" : "Vincular Usuario"}
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
