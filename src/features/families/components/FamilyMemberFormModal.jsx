import { useEffect, useState } from "react";
import { Modal } from "@/shared/components/Modal";
import { Button } from "@/shared/components/Button";
import { IconInfoCircle } from "@tabler/icons-react";
import { INITIAL_FAMILY_MEMBER_FORM } from "../models/familyModel";
import { FAMILY_COUNTRIES, FAMILY_RELATIONSHIPS } from "../constants/familyConstants";

export const FamilyMemberFormModal = ({ isOpen, onClose, initialData = null, onSubmit, isSaving = false }) => {
    const isEditing = Boolean(initialData?.id);
    const isAlreadyLinked = initialData?.invitationStatus === "accepted";

    const [formData, setFormData] = useState(INITIAL_FAMILY_MEMBER_FORM);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (!isOpen) return;
        setErrors({});

        if (initialData) {
            setFormData({
                name: initialData.name ?? "",
                country: initialData.country ?? "Chile",
                identifier: initialData.identifier ?? "",
                email: initialData.email ?? "",
                phone: initialData.phone ?? "",
                birthDate: initialData.birthDate ?? "",
                relationship: initialData.relationship && initialData.relationship !== "head" ? initialData.relationship : "spouse",
                notes: initialData.notes ?? "",
                status: Boolean(initialData.status ?? true),
            });
        } else {
            setFormData(INITIAL_FAMILY_MEMBER_FORM);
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
            setErrors({ name: ["El nombre del integrante es obligatorio."] });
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
        <Modal isOpen={isOpen} onClose={onClose} size="lg" disableClose={isSaving}>
            <Modal.Header>{isEditing ? "Editar Integrante Familiar" : "Agregar Integrante Familiar"}</Modal.Header>

            <form onSubmit={handleSubmit} noValidate>
                <Modal.Body>
                    <div className="alert alert-teal border-0 py-2 px-3 small d-flex align-items-start gap-2 mb-3">
                        <IconInfoCircle size={18} className="text-teal flex-shrink-0 mt-1" />
                        <div>
                            Si el <strong>RUT / DNI</strong> (o correo) coincide con un usuario registrado en BrunOS, recibirá una <strong>notificación de autorización</strong>. Su cuenta solo quedará vinculada si la acepta.
                        </div>
                    </div>

                    <div className="row g-3">
                        <div className="col-12 col-md-7">
                            <label className="form-label required">Nombre completo</label>
                            <input type="text" name="name" className={`form-control ${errors.name ? "is-invalid" : ""}`} value={formData.name} onChange={handleChange} placeholder="Ej: Camila Soto" disabled={isSaving} required autoFocus />
                            {errors.name && <div className="invalid-feedback">{errors.name[0]}</div>}
                        </div>

                        <div className="col-12 col-md-5">
                            <label className="form-label required">Parentesco / Relación</label>
                            <select name="relationship" className={`form-select ${errors.relationship ? "is-invalid" : ""}`} value={formData.relationship} onChange={handleChange} disabled={isSaving}>
                                {FAMILY_RELATIONSHIPS.map((rel) => (
                                    <option key={rel.value} value={rel.value}>
                                        {rel.label}
                                    </option>
                                ))}
                            </select>
                            {errors.relationship && <div className="invalid-feedback">{errors.relationship[0]}</div>}
                        </div>

                        <div className="col-12 col-md-5">
                            <label className="form-label">País del documento</label>
                            <select name="country" className="form-select" value={formData.country} onChange={handleChange} disabled={isSaving || isAlreadyLinked}>
                                {FAMILY_COUNTRIES.map((c) => (
                                    <option key={c.value} value={c.value}>
                                        {c.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-12 col-md-7">
                            <label className="form-label">RUT / DNI (Cruce automático con usuario)</label>
                            <input type="text" name="identifier" className={`form-control ${errors.identifier ? "is-invalid" : ""}`} value={formData.identifier} onChange={handleChange} placeholder="Ej: 18.384.255-2" disabled={isSaving || isAlreadyLinked} />
                            {errors.identifier && <div className="invalid-feedback">{errors.identifier[0]}</div>}
                        </div>

                        <div className="col-12 col-md-5">
                            <label className="form-label">Correo electrónico (Opcional)</label>
                            <input type="email" name="email" className={`form-control ${errors.email ? "is-invalid" : ""}`} value={formData.email} onChange={handleChange} placeholder="correo@ejemplo.com" disabled={isSaving || isAlreadyLinked} />
                            {errors.email && <div className="invalid-feedback">{errors.email[0]}</div>}
                        </div>

                        <div className="col-12 col-md-4">
                            <label className="form-label">Teléfono (Opcional)</label>
                            <input type="text" name="phone" className="form-control" value={formData.phone} onChange={handleChange} placeholder="+56 9 1234 5678" disabled={isSaving} />
                        </div>

                        <div className="col-12 col-md-3">
                            <label className="form-label">Fecha nacimiento</label>
                            <input type="date" name="birthDate" className="form-control" value={formData.birthDate} onChange={handleChange} disabled={isSaving} />
                        </div>

                        <div className="col-12">
                            <label className="form-label">Notas (Opcional)</label>
                            <textarea name="notes" rows={2} className="form-control" value={formData.notes} onChange={handleChange} placeholder="Observaciones, alergias, datos adicionales..." disabled={isSaving} />
                        </div>
                    </div>
                </Modal.Body>

                <Modal.Footer className="justify-content-end gap-2">
                    <Button type="button" variant="outline-secondary" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant="teal" loading={isSaving}>
                        {isEditing ? "Guardar Cambios" : "Agregar Integrante"}
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
