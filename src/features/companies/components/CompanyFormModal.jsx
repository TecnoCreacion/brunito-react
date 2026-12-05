import { useEffect, useState } from "react";
import { Modal } from "@/shared/components/Modal/Modal";
import { Button } from "@/shared/components/Button";
import { createCompanyModel } from "../models/companyModel";
import { COMPANY_CURRENCIES } from "../constants/companyConstants";

export const CompanyFormModal = ({ isOpen, onClose, initialData = null, onSubmit, isSaving = false }) => {
    const isEditing = Boolean(initialData?.id);
    const [formData, setFormData] = useState(() => createCompanyModel());
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (isOpen) {
            setFormData(createCompanyModel(initialData || {}));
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
            <Modal.Header>{isEditing ? "Editar Empresa" : "Nueva Empresa"}</Modal.Header>

            <form onSubmit={handleSubmit} noValidate>
                <Modal.Body>
                    <div className="row g-3">
                        <div className="col-12 col-md-7">
                            <label className="form-label required">Nombre comercial</label>
                            <input type="text" name="name" className={`form-control ${errors.name ? "is-invalid" : ""}`} value={formData.name} onChange={handleChange} placeholder="Ej. TecnoCreación SpA" disabled={isSaving} required />
                            {errors.name && <div className="invalid-feedback">{errors.name[0]}</div>}
                        </div>

                        <div className="col-12 col-md-5">
                            <label className="form-label">RUT / Identificador</label>
                            <input type="text" name="identifier" className={`form-control ${errors.identifier ? "is-invalid" : ""}`} value={formData.identifier} onChange={handleChange} placeholder="76.123.456-7" disabled={isSaving} />
                            {errors.identifier && <div className="invalid-feedback">{errors.identifier[0]}</div>}
                        </div>

                        <div className="col-12">
                            <label className="form-label">Razón social</label>
                            <input type="text" name="legalName" className={`form-control ${errors.legal_name ? "is-invalid" : ""}`} value={formData.legalName} onChange={handleChange} placeholder="Razón social legal (opcional)" disabled={isSaving} />
                            {errors.legal_name && <div className="invalid-feedback">{errors.legal_name[0]}</div>}
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label">País</label>
                            <input type="text" name="country" className="form-control" value={formData.country} onChange={handleChange} disabled={isSaving} />
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label">Moneda base</label>
                            <select name="currency" className="form-select" value={formData.currency} onChange={handleChange} disabled={isSaving}>
                                {COMPANY_CURRENCIES.map((c) => (
                                    <option key={c.value} value={c.value}>
                                        {c.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-12">
                            <label className="form-label">Descripción</label>
                            <textarea name="description" rows={2} className="form-control" value={formData.description} onChange={handleChange} placeholder="Giro o notas breves de la organización..." disabled={isSaving} />
                        </div>
                    </div>
                </Modal.Body>

                <Modal.Footer className="justify-content-end gap-2">
                    <Button type="button" variant="outline-secondary" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant="primary" loading={isSaving}>
                        {isEditing ? "Guardar Cambios" : "Crear Empresa"}
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
