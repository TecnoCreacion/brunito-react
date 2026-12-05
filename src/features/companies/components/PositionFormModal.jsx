import { useEffect, useState } from "react";
import { Modal } from "@/shared/components/Modal/Modal";
import { Button } from "@/shared/components/Button";
import { createCompanyPositionModel } from "../models/companyPositionModel";

export const PositionFormModal = ({ isOpen, onClose, initialData = null, permissionsCatalog = [], onSubmit, isSaving = false }) => {
    const isEditing = Boolean(initialData?.id);
    const [formData, setFormData] = useState(() => createCompanyPositionModel());
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (isOpen) {
            setFormData(createCompanyPositionModel(initialData || {}));
            setErrors({});
        }
    }, [isOpen, initialData]);

    const selectedPermissions = formData.permissions ?? [];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: null }));
        }
    };

    const handleTogglePermission = (permissionKey) => {
        setFormData((prev) => {
            const current = prev.permissions ?? [];
            const exists = current.includes(permissionKey);
            return {
                ...prev,
                permissions: exists ? current.filter((k) => k !== permissionKey) : [...current, permissionKey],
            };
        });
    };

    const handleToggleModuleGroup = (groupPermissions = []) => {
        const groupKeys = groupPermissions.map((p) => p.key);
        const allSelected = groupKeys.every((k) => selectedPermissions.includes(k));

        setFormData((prev) => {
            const current = prev.permissions ?? [];
            return {
                ...prev,
                permissions: allSelected ? current.filter((k) => !groupKeys.includes(k)) : Array.from(new Set([...current, ...groupKeys])),
            };
        });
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
        <Modal isOpen={isOpen} onClose={onClose} size="lg" scrollable disableClose={isSaving}>
            <Modal.Header>{isEditing ? "Editar Cargo y Permisos" : "Nuevo Cargo"}</Modal.Header>

            <form onSubmit={handleSubmit} className="d-flex flex-column flex-grow-1 overflow-hidden" noValidate>
                <Modal.Body>
                    <div className="row g-3 mb-3">
                        <div className="col-12 col-md-5">
                            <label className="form-label required">Nombre del cargo</label>
                            <input type="text" name="name" className={`form-control ${errors.name ? "is-invalid" : ""}`} value={formData.name} onChange={handleChange} placeholder="Ej. Contador, Gerente..." disabled={isSaving} required />
                            {errors.name && <div className="invalid-feedback">{errors.name[0]}</div>}
                        </div>

                        <div className="col-12 col-md-7">
                            <label className="form-label">Descripción</label>
                            <input type="text" name="description" className="form-control" value={formData.description} onChange={handleChange} placeholder="Responsabilidades principales del cargo" disabled={isSaving} />
                        </div>
                    </div>

                    <div className="mb-2 d-flex align-items-center justify-content-between">
                        <label className="form-label mb-0 required">Permisos asignados al cargo</label>
                        {errors.permissions && <small className="text-danger">{errors.permissions[0]}</small>}
                    </div>

                    <div className="row g-3">
                        {permissionsCatalog.map((group) => {
                            const groupPerms = group.permissions ?? [];
                            const allChecked = groupPerms.length > 0 && groupPerms.every((p) => selectedPermissions.includes(p.key));

                            return (
                                <div key={group.module} className="col-12 col-md-6">
                                    <div className="card h-100 border">
                                        <div className="card-header py-2 d-flex align-items-center justify-content-between bg-light">
                                            <span className="fw-semibold small">{group.label}</span>
                                            <button type="button" className="btn btn-link btn-sm p-0 text-decoration-none" onClick={() => handleToggleModuleGroup(groupPerms)} disabled={isSaving}>
                                                {allChecked ? "Quitar todos" : "Marcar todos"}
                                            </button>
                                        </div>
                                        <div className="card-body py-2">
                                            {groupPerms.map((perm) => (
                                                <label key={perm.key} className="form-check mb-2 cursor-pointer">
                                                    <input type="checkbox" className="form-check-input" checked={selectedPermissions.includes(perm.key)} onChange={() => handleTogglePermission(perm.key)} disabled={isSaving} />
                                                    <span className="form-check-label">
                                                        <span className="d-block fw-medium small">{perm.label}</span>
                                                        <span className="d-block text-muted" style={{ fontSize: "0.75rem" }}>
                                                            {perm.description}
                                                        </span>
                                                    </span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </Modal.Body>

                <Modal.Footer className="justify-content-end gap-2">
                    <Button type="button" variant="outline-secondary" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant="primary" loading={isSaving} disabled={selectedPermissions.length === 0}>
                        {isEditing ? "Guardar Cargo" : "Crear Cargo"}
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
