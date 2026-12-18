import { useEffect, useState } from "react";
import { Modal } from "@/shared/components/Modal";
import { Button } from "@/shared/components/Button";
import { INITIAL_RECURRING_EXPENSE_FORM } from "../models/recurringExpenseModel";
import { RECURRING_FREQUENCIES, RECURRING_FREQUENCY_OPTIONS } from "../constants/recurringExpenseConstants";

export const RecurringExpenseFormModal = ({ isOpen, onClose, initialData = null, defaultCompanyId = null, companies = [], categories = [], onSubmit, isSaving = false }) => {
    const isEditing = Boolean(initialData?.id);
    const [formData, setFormData] = useState(INITIAL_RECURRING_EXPENSE_FORM);
    const [errors, setErrors] = useState({});

    const isIrregular = formData.frequency === RECURRING_FREQUENCIES.IRREGULAR;

    useEffect(() => {
        if (!isOpen) return;

        setErrors({});

        if (initialData) {
            setFormData({
                companyId: initialData.companyId ?? null,
                storeId: initialData.storeId ?? null,
                categoryId: initialData.categoryId ?? null,
                accountId: initialData.accountId ?? null,
                bankAccountId: initialData.bankAccountId ?? null,
                bankCardId: initialData.bankCardId ?? null,
                title: initialData.title ?? "",
                providerName: initialData.providerName ?? "",
                clientNumber: initialData.clientNumber ?? "",
                description: initialData.description ?? "",
                frequency: initialData.frequency ?? RECURRING_FREQUENCIES.MONTHLY,
                dueDay: initialData.dueDay ?? "",
                isVariable: Boolean(initialData.isVariable ?? true),
                estimatedAmount: initialData.estimatedAmount !== null && initialData.estimatedAmount !== undefined ? String(initialData.estimatedAmount) : "",
                nextDueDate: initialData.nextDueDate ?? "",
                isActive: Boolean(initialData.isActive ?? true),
            });
        } else {
            setFormData({
                ...INITIAL_RECURRING_EXPENSE_FORM,
                companyId: defaultCompanyId ?? null,
            });
        }
    }, [isOpen, initialData, defaultCompanyId]);

    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: null }));
        }
    };

    const validate = () => {
        const nextErrors = {};
        if (!String(formData.title).trim()) {
            nextErrors.title = "El nombre del gasto o servicio es obligatorio.";
        }
        if (!isIrregular && formData.dueDay !== "") {
            const day = Number(formData.dueDay);
            if (Number.isNaN(day) || day < 1 || day > 31) {
                nextErrors.dueDay = "El día debe estar entre 1 y 31.";
            }
        }
        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e?.preventDefault?.();
        if (!validate()) return;

        await onSubmit(formData);
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="lg" disableClose={isSaving}>
            <Modal.Header>{isEditing ? "Editar Gasto Fijo / Servicio" : "Nuevo Gasto Fijo / Servicio"}</Modal.Header>

            <form onSubmit={handleSubmit} noValidate>
                <Modal.Body>
                    <div className="row g-3">
                        {companies.length > 0 && !isEditing && (
                            <div className="col-12">
                                <label className="form-label">Contexto financiero</label>
                                <select className="form-select" value={formData.companyId ?? ""} onChange={(e) => handleChange("companyId", e.target.value ? Number(e.target.value) : null)}>
                                    <option value="">Personal</option>
                                    {companies.map((c) => (
                                        <option key={c.id} value={c.id}>
                                            Empresa: {c.name} ({c.currency})
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}

                        <div className="col-12 col-md-7">
                            <label className="form-label required">Nombre del servicio o gasto</label>
                            <input type="text" className={`form-control ${errors.title ? "is-invalid" : ""}`} placeholder="Ej: Cuenta de Agua, Luz Enel, Gas 15kg, Internet..." value={formData.title} onChange={(e) => handleChange("title", e.target.value)} />
                            {errors.title && <div className="invalid-feedback">{errors.title}</div>}
                        </div>

                        <div className="col-12 col-md-5">
                            <label className="form-label">Frecuencia estimada</label>
                            <select className="form-select" value={formData.frequency} onChange={(e) => handleChange("frequency", e.target.value)}>
                                {RECURRING_FREQUENCY_OPTIONS.map((opt) => (
                                    <option key={opt.value} value={opt.value}>
                                        {opt.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label">Proveedor</label>
                            <input type="text" className="form-control" placeholder="Ej: Aguas del Valle, CGE, Lipigas..." value={formData.providerName} onChange={(e) => handleChange("providerName", e.target.value)} />
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label">N° de Cliente / Medidor (opcional)</label>
                            <input type="text" className="form-control" placeholder="Para pagar rápido desde la web del proveedor" value={formData.clientNumber} onChange={(e) => handleChange("clientNumber", e.target.value)} />
                        </div>

                        {categories.length > 0 && (
                            <div className="col-12 col-md-6">
                                <label className="form-label">Categoría por defecto</label>
                                <select className="form-select" value={formData.categoryId ?? ""} onChange={(e) => handleChange("categoryId", e.target.value ? Number(e.target.value) : null)}>
                                    <option value="">Sin categoría</option>
                                    {categories.map((cat) => (
                                        <option key={cat.id} value={cat.id}>
                                            {cat.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}

                        <div className={`col-12 ${categories.length > 0 ? "col-md-6" : "col-md-4"}`}>
                            <label className="form-label">Monto referencial (opcional)</label>
                            <input type="number" step="0.01" min="0" className="form-control" placeholder="Se actualiza al registrar cada pago" value={formData.estimatedAmount} onChange={(e) => handleChange("estimatedAmount", e.target.value)} />
                        </div>

                        {!isIrregular && (
                            <>
                                <div className="col-12 col-md-6">
                                    <label className="form-label">Día habitual de pago (1–31)</label>
                                    <input type="number" min="1" max="31" className={`form-control ${errors.dueDay ? "is-invalid" : ""}`} placeholder="Ej: 15" value={formData.dueDay} onChange={(e) => handleChange("dueDay", e.target.value)} />
                                    {errors.dueDay && <div className="invalid-feedback">{errors.dueDay}</div>}
                                </div>

                                <div className="col-12 col-md-6">
                                    <label className="form-label">Próximo vencimiento</label>
                                    <input type="date" className="form-control" value={formData.nextDueDate} onChange={(e) => handleChange("nextDueDate", e.target.value)} />
                                </div>
                            </>
                        )}

                        <div className="col-12 d-flex flex-wrap gap-4">
                            <label className="form-check form-switch mb-0">
                                <input type="checkbox" className="form-check-input" checked={formData.isVariable} onChange={(e) => handleChange("isVariable", e.target.checked)} />
                                <span className="form-check-label">Monto variable según consumo (ej: agua, luz, gas)</span>
                            </label>

                            {isEditing && (
                                <label className="form-check form-switch mb-0">
                                    <input type="checkbox" className="form-check-input" checked={formData.isActive} onChange={(e) => handleChange("isActive", e.target.checked)} />
                                    <span className="form-check-label">Activo</span>
                                </label>
                            )}
                        </div>

                        <div className="col-12">
                            <label className="form-label">Notas</label>
                            <textarea rows="2" className="form-control" placeholder="Detalles adicionales, portal de pago..." value={formData.description} onChange={(e) => handleChange("description", e.target.value)} />
                        </div>
                    </div>
                </Modal.Body>

                <Modal.Footer className="justify-content-end gap-2">
                    <Button type="button" variant="outline-secondary" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant="primary" loading={isSaving} disabled={isSaving}>
                        {isEditing ? "Guardar Cambios" : "Crear Gasto Fijo"}
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
