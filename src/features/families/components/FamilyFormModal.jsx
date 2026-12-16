import { useEffect, useState } from "react";
import { Modal } from "@/shared/components/Modal";
import { Button } from "@/shared/components/Button";
import { INITIAL_FAMILY_FORM } from "../models/familyModel";

export const FamilyFormModal = ({ isOpen, onClose, initialData = null, onSubmit, isSaving = false }) => {
    const isEditing = Boolean(initialData?.id);
    const [formData, setFormData] = useState(INITIAL_FAMILY_FORM);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (!isOpen) return;
        setErrors({});

        if (initialData) {
            setFormData({
                name: initialData.name ?? "",
                description: initialData.description ?? "",
                status: Boolean(initialData.status ?? true),
            });
        } else {
            setFormData(INITIAL_FAMILY_FORM);
        }
    }, [isOpen, initialData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: null }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});

        if (!String(formData.name).trim()) {
            setErrors({ name: ["El nombre del grupo familiar es obligatorio."] });
            return;
        }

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
            <Modal.Header>{isEditing ? "Editar Grupo Familiar" : "Nuevo Grupo Familiar"}</Modal.Header>

            <form onSubmit={handleSubmit} noValidate>
                <Modal.Body>
                    <div className="row g-3">
                        <div className="col-12">
                            <label className="form-label required">Nombre de la familia</label>
                            <input type="text" name="name" className={`form-control ${errors.name ? "is-invalid" : ""}`} value={formData.name} onChange={handleChange} placeholder="Ej: Familia Velásquez, Hogar Principal..." disabled={isSaving} required autoFocus />
                            {errors.name && <div className="invalid-feedback">{errors.name[0]}</div>}
                        </div>

                        <div className="col-12">
                            <label className="form-label">Descripción (Opcional)</label>
                            <textarea name="description" rows={2} className={`form-control ${errors.description ? "is-invalid" : ""}`} value={formData.description} onChange={handleChange} placeholder="Notas o referencia del núcleo familiar..." disabled={isSaving} />
                            {errors.description && <div className="invalid-feedback">{errors.description[0]}</div>}
                        </div>
                    </div>
                </Modal.Body>

                <Modal.Footer className="justify-content-end gap-2">
                    <Button type="button" variant="outline-secondary" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant="teal" loading={isSaving}>
                        {isEditing ? "Guardar Cambios" : "Crear Familia"}
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
