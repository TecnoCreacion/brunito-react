import { Modal } from "@/shared/components/Modal/Modal";
import { Button } from "@/shared/components/Button";
import { IconRepeat, IconReceipt } from "@tabler/icons-react";
import { useExpenseForm } from "../hooks/useExpenseForm";

const DOCUMENT_TYPES = [
    { value: "none", label: "Sin documento" },
    { value: "receipt", label: "Boleta" },
    { value: "invoice", label: "Factura" },
    { value: "ticket", label: "Comprobante / Voucher" },
    { value: "other", label: "Otro" },
];

const formatCurrency = (amount) => new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(amount || 0);

export const ExpenseFormModal = ({ isOpen, onClose, initialData = null, defaultCompanyId = null, companies = [], onSubmit, isSaving = false }) => {
    const hasCompanies = Array.isArray(companies) && companies.length > 0;

    const { formData, calculatedTotal, isEditing, errors, handleChange, handleSubmit } = useExpenseForm({
        isOpen,
        initialData,
        defaultCompanyId,
        onSubmitAction: onSubmit,
        onClose,
    });

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={isEditing ? "Editar Gasto" : "Registrar Nuevo Gasto"} size="lg">
            <form onSubmit={handleSubmit} noValidate>
                {errors.general && (
                    <div className="alert alert-danger" role="alert">
                        {errors.general}
                    </div>
                )}

                {/* Selector de Ámbito (Solo visible si el usuario tiene empresas vinculadas) */}
                {hasCompanies && (
                    <div className="mb-3">
                        <label className="form-label">Ámbito del gasto</label>
                        <select className={`form-select ${errors.company_id ? "is-invalid" : ""}`} value={formData.company_id ?? ""} onChange={(e) => handleChange("company_id", e.target.value ? Number(e.target.value) : null)} disabled={isSaving}>
                            <option value="">Personal</option>
                            {companies.map((company) => (
                                <option key={company.id} value={company.id}>
                                    Empresa: {company.name}
                                </option>
                            ))}
                        </select>
                        {errors.company_id && <div className="invalid-feedback">{errors.company_id[0]}</div>}
                    </div>
                )}

                <div className="row g-3 mb-3">
                    <div className="col-md-8">
                        <label className="form-label required">Concepto o descripción breve</label>
                        <input type="text" className={`form-control ${errors.title ? "is-invalid" : ""}`} placeholder="Ej: Cuenta de luz, Supermercado, Insumos oficina" value={formData.title} onChange={(e) => handleChange("title", e.target.value)} disabled={isSaving} required />
                        {errors.title && <div className="invalid-feedback">{errors.title[0]}</div>}
                    </div>

                    <div className="col-md-4">
                        <label className="form-label required">Fecha del gasto</label>
                        <input type="date" className={`form-control ${errors.expense_date ? "is-invalid" : ""}`} value={formData.expense_date} onChange={(e) => handleChange("expense_date", e.target.value)} disabled={isSaving} required />
                        {errors.expense_date && <div className="invalid-feedback">{errors.expense_date[0]}</div>}
                    </div>
                </div>

                {/* Clasificación: Gasto Fijo vs Gasto Actual */}
                <div className="card bg-light border-0 mb-3">
                    <div className="card-body py-2 px-3 d-flex align-items-center justify-content-between">
                        <div className="d-flex align-items-center gap-2">
                            {formData.is_fixed ? <IconRepeat size={20} className="text-warning" /> : <IconReceipt size={20} className="text-primary" />}
                            <div>
                                <div className="fw-medium">{formData.is_fixed ? "Gasto Fijo / Recurrente" : "Gasto Actual (Variable)"}</div>
                                <div className="text-muted small">Activa esta opción para servicios básicos como luz, agua, gas, internet o arriendo.</div>
                            </div>
                        </div>

                        <label className="form-check form-switch m-0">
                            <input className="form-check-input" type="checkbox" checked={formData.is_fixed} onChange={(e) => handleChange("is_fixed", e.target.checked)} disabled={isSaving} />
                        </label>
                    </div>
                </div>

                {/* Montos Financieros */}
                <div className="row g-3 mb-3">
                    <div className="col-md-4">
                        <label className="form-label required">Monto Neto</label>
                        <input type="number" step="0.01" min="0" className={`form-control ${errors.amount ? "is-invalid" : ""}`} placeholder="0" value={formData.amount} onChange={(e) => handleChange("amount", e.target.value)} disabled={isSaving} required />
                        {errors.amount && <div className="invalid-feedback">{errors.amount[0]}</div>}
                    </div>

                    <div className="col-md-4">
                        <label className="form-label">Impuestos / IVA</label>
                        <input type="number" step="0.01" min="0" className={`form-control ${errors.taxes ? "is-invalid" : ""}`} placeholder="0" value={formData.taxes} onChange={(e) => handleChange("taxes", e.target.value)} disabled={isSaving} />
                        {errors.taxes && <div className="invalid-feedback">{errors.taxes[0]}</div>}
                    </div>

                    <div className="col-md-4">
                        <label className="form-label">Total Calculado</label>
                        <div className="form-control-plaintext fw-bold fs-3 text-primary">{formatCurrency(calculatedTotal)}</div>
                    </div>
                </div>

                {/* Respaldo Tributario y Reembolso (si es Empresa) */}
                <div className="row g-3 mb-3">
                    <div className="col-md-6">
                        <label className="form-label">Tipo de documento</label>
                        <select className="form-select" value={formData.document_type} onChange={(e) => handleChange("document_type", e.target.value)} disabled={isSaving}>
                            {DOCUMENT_TYPES.map((doc) => (
                                <option key={doc.value} value={doc.value}>
                                    {doc.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="col-md-6">
                        <label className="form-label">N° Boleta / Factura</label>
                        <input type="text" className="form-control" placeholder="Opcional" value={formData.document_number} onChange={(e) => handleChange("document_number", e.target.value)} disabled={isSaving || formData.document_type === "none"} />
                    </div>
                </div>

                {Boolean(formData.company_id) && (
                    <div className="mb-3">
                        <label className="form-check">
                            <input className="form-check-input" type="checkbox" checked={formData.is_reimbursable} onChange={(e) => handleChange("is_reimbursable", e.target.checked)} disabled={isSaving} />
                            <span className="form-check-label">Pagado con fondos personales (marcar como gasto reembolsable por la empresa)</span>
                        </label>
                    </div>
                )}

                <div className="mb-3">
                    <label className="form-label">Notas adicionales</label>
                    <textarea className="form-control" rows="2" placeholder="Detalles opcionales..." value={formData.description} onChange={(e) => handleChange("description", e.target.value)} disabled={isSaving} />
                </div>

                <div className="d-flex justify-content-end gap-2 pt-2 border-top">
                    <button type="button" className="btn btn-link link-secondary" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </button>
                    <Button type="submit" variant="primary" loading={isSaving}>
                        {isEditing ? "Actualizar Gasto" : "Guardar Gasto"}
                    </Button>
                </div>
            </form>
        </Modal>
    );
};
