import { useEffect, useState } from "react";
import { Modal } from "@/shared/components/Modal/Modal";
import { Button } from "@/shared/components/Button";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { IconGift, IconCheck, IconTrash, IconRepeat } from "@tabler/icons-react";
import { INITIAL_IMPORTANT_DATE_FORM, IMPORTANT_DATE_CATEGORIES, IMPORTANT_DATE_COLORS } from "../models/plannerImportantDateModel";

const MONTHS = [
    { value: 1, label: "Enero" },
    { value: 2, label: "Febrero" },
    { value: 3, label: "Marzo" },
    { value: 4, label: "Abril" },
    { value: 5, label: "Mayo" },
    { value: 6, label: "Junio" },
    { value: 7, label: "Julio" },
    { value: 8, label: "Agosto" },
    { value: 9, label: "Septiembre" },
    { value: 10, label: "Octubre" },
    { value: 11, label: "Noviembre" },
    { value: 12, label: "Diciembre" },
];

export const ImportantDateModal = ({ isOpen, onClose, initialData = null, onSave, onDelete, isSaving = false, isDeleting = false }) => {
    const isEditing = Boolean(initialData?.id);
    const isBusy = isSaving || isDeleting;

    const [form, setForm] = useState(INITIAL_IMPORTANT_DATE_FORM);
    const [errors, setErrors] = useState({});
    const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = useState(false);

    useEffect(() => {
        if (!isOpen) return;
        setErrors({});
        setIsConfirmDeleteOpen(false);

        if (initialData) {
            setForm({
                id: initialData.id,
                title: initialData.title || "",
                description: initialData.description || "",
                category: initialData.category || "birthday",
                month: Number(initialData.month || 1),
                day: Number(initialData.day || 1),
                originYear: initialData.originYear || "",
                color: initialData.color || "danger",
                isAnnual: Boolean(initialData.isAnnual ?? true),
            });
        } else {
            setForm(INITIAL_IMPORTANT_DATE_FORM);
        }
    }, [isOpen, initialData]);

    const handleChange = (field, value) => {
        setForm((prev) => {
            const next = { ...prev, [field]: value };
            if (field === "category" && !isEditing) {
                const catMeta = IMPORTANT_DATE_CATEGORIES.find((c) => c.value === value);
                if (catMeta) next.color = catMeta.defaultColor;
            }
            return next;
        });
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: null }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const nextErrors = {};

        if (!form.title.trim()) nextErrors.title = ["El nombre del hito o persona es obligatorio."];
        if (form.day < 1 || form.day > 31) nextErrors.day = ["El día debe estar entre 1 y 31."];

        if (Object.keys(nextErrors).length > 0) {
            setErrors(nextErrors);
            return;
        }

        try {
            await onSave(form);
            onClose();
        } catch (err) {
            if (err?.response?.data?.errors) {
                setErrors(err.response.data.errors);
            }
        }
    };

    const handleConfirmDelete = async () => {
        if (!initialData?.id || !onDelete) return;
        await onDelete(initialData.id);
        setIsConfirmDeleteOpen(false);
        onClose();
    };

    return (
        <>
            <Modal isOpen={isOpen} onClose={onClose} size="md" disableClose={isBusy}>
                <Modal.Header>
                    <span className="d-flex align-items-center gap-2">
                        <IconGift size={20} className="text-danger" />
                        <span>{isEditing ? "Editar Fecha Importante" : "Nueva Fecha Importante"}</span>
                    </span>
                </Modal.Header>

                <form onSubmit={handleSubmit} noValidate>
                    <Modal.Body>
                        <div className="mb-3">
                            <label className="form-label required">Título o Nombre</label>
                            <input type="text" className={`form-control ${errors.title ? "is-invalid" : ""}`} placeholder="Ej: Cumpleaños de Mamá, Fiestas Patrias, Aniversario..." value={form.title} onChange={(e) => handleChange("title", e.target.value)} disabled={isBusy} required autoFocus />
                            {errors.title && <div className="invalid-feedback">{errors.title[0]}</div>}
                        </div>

                        <div className="row g-3 mb-3">
                            <div className="col-sm-6">
                                <label className="form-label">Categoría</label>
                                <select className="form-select" value={form.category} onChange={(e) => handleChange("category", e.target.value)} disabled={isBusy}>
                                    {IMPORTANT_DATE_CATEGORIES.map((cat) => (
                                        <option key={cat.value} value={cat.value}>
                                            {cat.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-sm-6">
                                <label className="form-label">Color en Calendario</label>
                                <select className="form-select" value={form.color} onChange={(e) => handleChange("color", e.target.value)} disabled={isBusy}>
                                    {IMPORTANT_DATE_COLORS.map((c) => (
                                        <option key={c.value} value={c.value}>
                                            {c.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="row g-3 mb-3">
                            <div className="col-4">
                                <label className="form-label required">Día</label>
                                <input type="number" min="1" max="31" className={`form-control ${errors.day ? "is-invalid" : ""}`} value={form.day} onChange={(e) => handleChange("day", Number(e.target.value))} disabled={isBusy} required />
                                {errors.day && <div className="invalid-feedback">{errors.day[0]}</div>}
                            </div>

                            <div className="col-4">
                                <label className="form-label required">Mes</label>
                                <select className="form-select" value={form.month} onChange={(e) => handleChange("month", Number(e.target.value))} disabled={isBusy}>
                                    {MONTHS.map((m) => (
                                        <option key={m.value} value={m.value}>
                                            {m.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-4">
                                <label className="form-label">Año origen (Opcional)</label>
                                <input type="number" min="1900" max="2100" placeholder="Ej: 1995" className="form-control" value={form.originYear} onChange={(e) => handleChange("originYear", e.target.value)} disabled={isBusy} />
                            </div>
                        </div>

                        <div className="mb-3">
                            <label className="form-check form-switch cursor-pointer">
                                <input className="form-check-input" type="checkbox" checked={form.isAnnual} onChange={(e) => handleChange("isAnnual", e.target.checked)} disabled={isBusy} />
                                <span className="form-check-label d-inline-flex align-items-center gap-1">
                                    <IconRepeat size={15} className="text-primary" />
                                    <span>Repetir automáticamente todos los años en el calendario</span>
                                </span>
                            </label>
                        </div>

                        <div>
                            <label className="form-label">Notas (Opcional)</label>
                            <textarea className="form-control" rows="2" placeholder="Detalles adicionales o recordatorio..." value={form.description} onChange={(e) => handleChange("description", e.target.value)} disabled={isBusy} />
                        </div>
                    </Modal.Body>

                    <Modal.Footer className="bg-light">
                        <div>
                            {isEditing && onDelete && (
                                <Button type="button" variant="danger" outline disabled={isBusy} onClick={() => setIsConfirmDeleteOpen(true)} className="d-inline-flex align-items-center gap-1">
                                    <IconTrash size={16} />
                                    <span>Eliminar</span>
                                </Button>
                            )}
                        </div>

                        <div className="d-flex align-items-center gap-2">
                            <button type="button" className="btn btn-link link-secondary" onClick={onClose} disabled={isBusy}>
                                Cancelar
                            </button>
                            <Button type="submit" variant="primary" loading={isSaving} disabled={isDeleting}>
                                {!isSaving && <IconCheck size={16} className="me-1" />}
                                {isEditing ? "Actualizar" : "Guardar Fecha"}
                            </Button>
                        </div>
                    </Modal.Footer>
                </form>
            </Modal>

            <ConfirmDialog isOpen={isConfirmDeleteOpen} title="Eliminar fecha importante" message={`¿Estás seguro de que deseas eliminar "${initialData?.title}"? Dejará de proyectarse en el calendario.`} variant="danger" confirmLabel="Sí, eliminar" loading={isDeleting} onConfirm={handleConfirmDelete} onCancel={() => setIsConfirmDeleteOpen(false)} />
        </>
    );
};
