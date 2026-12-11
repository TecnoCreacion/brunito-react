import { Modal } from "@/shared/components/Modal/Modal";
import { Button } from "@/shared/components/Button";
import { IconTag, IconDeviceFloppy, IconX } from "@tabler/icons-react";
import { usePlannerTagForm } from "../hooks/usePlannerTagForm";

const TAG_COLOR_OPTIONS = [
    { value: "primary", label: "Azul" },
    { value: "success", label: "Verde" },
    { value: "warning", label: "Amarillo" },
    { value: "danger", label: "Rojo" },
    { value: "info", label: "Celeste" },
    { value: "purple", label: "Morado" },
    { value: "secondary", label: "Gris" },
];

export const PlannerTagFormModal = ({ isOpen, onClose }) => {
    const { formData, errors, isCreating, handleChange, handleCreateTag } = usePlannerTagForm();

    const handleFormSubmit = async (e) => {
        const ok = await handleCreateTag(e);
        if (ok && onClose) {
            onClose();
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="sm" disableClose={isCreating}>
            <Modal.Header>
                <span className="d-flex align-items-center gap-2">
                    <IconTag size={18} className="text-primary" />
                    Nueva Etiqueta
                </span>
            </Modal.Header>

            <form onSubmit={handleFormSubmit} noValidate>
                <Modal.Body>
                    {errors.general && (
                        <div className="alert alert-danger py-2 small" role="alert">
                            {errors.general}
                        </div>
                    )}

                    <div className="mb-3">
                        <label className="form-label required">Nombre</label>
                        <input type="text" className={`form-control ${errors.name ? "is-invalid" : ""}`} placeholder="Ej: Urgente, Reunión..." value={formData.name} onChange={(e) => handleChange("name", e.target.value)} disabled={isCreating} autoFocus />
                        {errors.name && <div className="invalid-feedback">{errors.name[0]}</div>}
                    </div>

                    <div className="mb-2">
                        <label className="form-label">Color distintivo</label>
                        <div className="d-flex flex-wrap gap-2">
                            {TAG_COLOR_OPTIONS.map((option) => {
                                const isSelected = formData.color === option.value;
                                return (
                                    <button key={option.value} type="button" onClick={() => handleChange("color", option.value)} className={`btn btn-sm rounded-pill d-flex align-items-center gap-1 ${isSelected ? `btn-${option.value}` : `btn-outline-${option.value}`}`} title={option.label} disabled={isCreating}>
                                        <span className={`badge bg-${option.value} rounded-circle p-1`} style={{ width: "8px", height: "8px" }} />
                                        <span className="small">{option.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                        {errors.color && <div className="text-danger small mt-1">{errors.color[0]}</div>}
                    </div>

                    <div className="mt-3 pt-2 border-top d-flex align-items-center justify-content-between">
                        <span className="text-muted small">Vista previa:</span>
                        <span className={`badge bg-${formData.color} text-white px-2 py-1`}>{formData.name.trim() || "Etiqueta"}</span>
                    </div>
                </Modal.Body>

                <Modal.Footer>
                    <button type="button" className="btn btn-link link-secondary" onClick={onClose} disabled={isCreating}>
                        <IconX size={16} className="me-1" />
                        Cancelar
                    </button>
                    <Button type="submit" variant="primary" loading={isCreating}>
                        {!isCreating && <IconDeviceFloppy size={16} className="me-1" />}
                        Guardar
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
