import { Modal } from "@/shared/components/Modal/Modal";
import { Button } from "@/shared/components/Button";
import { IconRepeat, IconReceipt, IconBuilding, IconFileText, IconNotes, IconCheck, IconCash } from "@tabler/icons-react";
import { EXPENSE_DOCUMENT_TYPES } from "../constants/expenseConstants";
import { useExpenseForm } from "../hooks/useExpenseForm";

const formatCurrency = (amount) =>
    new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency: "CLP",
        maximumFractionDigits: 0,
    }).format(amount || 0);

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
        <Modal isOpen={isOpen} onClose={onClose} size="lg" disableClose={isSaving}>
            <Modal.Header>{isEditing ? "Editar Gasto" : "Registrar Nuevo Gasto"}</Modal.Header>

            <form onSubmit={handleSubmit} noValidate className="d-flex flex-column flex-grow-1 overflow-hidden">
                <Modal.Body className="p-0 overflow-y-auto">
                    <div className="p-4 p-md-5 animate-fade-in">
                        {errors.general && (
                            <div className="alert alert-danger mb-4" role="alert">
                                {errors.general}
                            </div>
                        )}

                        <div className="row g-4">
                            {/* Ámbito del gasto (Personal vs Empresa) */}
                            {hasCompanies && (
                                <div className="col-12">
                                    <label className="form-label fw-medium d-flex align-items-center gap-2">
                                        <IconBuilding size={16} className="text-muted" /> Ámbito del gasto
                                    </label>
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

                            {/* Concepto, Fecha y Hora */}
                            <div className="col-12 col-md-6">
                                <label className="form-label fw-medium">
                                    Concepto o descripción breve <span className="text-danger">*</span>
                                </label>
                                <input type="text" className={`form-control bg-light border-0 ${errors.title ? "is-invalid" : ""}`} placeholder="Ej: Cuenta de luz, Supermercado, Insumos oficina" value={formData.title} onChange={(e) => handleChange("title", e.target.value)} disabled={isSaving} required />
                                {errors.title && <div className="invalid-feedback">{errors.title[0]}</div>}
                            </div>

                            <div className="col-7 col-md-3">
                                <label className="form-label fw-medium">
                                    Fecha <span className="text-danger">*</span>
                                </label>
                                <input type="date" className={`form-control bg-light border-0 ${errors.expense_date ? "is-invalid" : ""}`} value={formData.expense_date} onChange={(e) => handleChange("expense_date", e.target.value)} disabled={isSaving} required />
                                {errors.expense_date && <div className="invalid-feedback">{errors.expense_date[0]}</div>}
                            </div>

                            <div className="col-5 col-md-3">
                                <label className="form-label fw-medium">Hora</label>
                                <input type="time" className={`form-control bg-light border-0 ${errors.expense_time ? "is-invalid" : ""}`} value={formData.expense_time ?? ""} onChange={(e) => handleChange("expense_time", e.target.value)} disabled={isSaving} />
                                {errors.expense_time && <div className="invalid-feedback">{errors.expense_time[0]}</div>}
                            </div>

                            {/* Clasificación: Gasto Fijo vs Variable */}
                            <div className="col-12">
                                <div className="card border bg-light-subtle rounded-3 p-3">
                                    <div className="d-flex align-items-center justify-content-between gap-3">
                                        <div className="d-flex align-items-start gap-3">
                                            <div className={`avatar avatar-sm rounded ${formData.is_fixed ? "bg-warning-lt text-warning" : "bg-primary-lt text-primary"} mt-1`}>{formData.is_fixed ? <IconRepeat size={18} /> : <IconReceipt size={18} />}</div>
                                            <div>
                                                <div className="fw-semibold text-body">{formData.is_fixed ? "Gasto Fijo / Recurrente" : "Gasto Actual (Variable)"}</div>
                                                <div className="text-muted small">Actívalo para compromisos mensuales como luz, agua, gas, internet o arriendo.</div>
                                            </div>
                                        </div>

                                        <label className="form-check form-switch m-0 flex-shrink-0 cursor-pointer">
                                            <input className="form-check-input" type="checkbox" checked={formData.is_fixed} onChange={(e) => handleChange("is_fixed", e.target.checked)} disabled={isSaving} />
                                        </label>
                                    </div>
                                </div>
                            </div>

                            {/* Montos Financieros */}
                            <div className="col-12">
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <h6 className="text-primary d-flex align-items-center gap-2 mb-0">
                                        <IconCash size={18} /> Desglose Financiero
                                    </h6>
                                </div>

                                <div className="card border bg-light-subtle rounded-3 p-3">
                                    <div className="row g-3 align-items-center">
                                        <div className="col-12 col-sm-4">
                                            <label className="form-label text-muted small text-uppercase">
                                                Monto Neto <span className="text-danger">*</span>
                                            </label>
                                            <div className="input-group">
                                                <span className="input-group-text bg-white">$</span>
                                                <input type="number" step="0.01" min="0" className={`form-control ${errors.amount ? "is-invalid" : ""}`} placeholder="0" value={formData.amount} onChange={(e) => handleChange("amount", e.target.value)} disabled={isSaving} required />
                                                {errors.amount && <div className="invalid-feedback">{errors.amount[0]}</div>}
                                            </div>
                                        </div>

                                        <div className="col-12 col-sm-4">
                                            <label className="form-label text-muted small text-uppercase">Impuestos / IVA</label>
                                            <div className="input-group">
                                                <span className="input-group-text bg-white">$</span>
                                                <input type="number" step="0.01" min="0" className={`form-control ${errors.taxes ? "is-invalid" : ""}`} placeholder="0" value={formData.taxes} onChange={(e) => handleChange("taxes", e.target.value)} disabled={isSaving} />
                                                {errors.taxes && <div className="invalid-feedback">{errors.taxes[0]}</div>}
                                            </div>
                                        </div>

                                        <div className="col-12 col-sm-4">
                                            <div className="p-2 px-3 rounded-3 bg-primary-lt text-sm-end">
                                                <div className="text-muted small text-uppercase fw-medium">Total Calculado</div>
                                                <div className="fw-bold fs-2 text-primary lh-sm">{formatCurrency(calculatedTotal)}</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Respaldo Tributario y Notas */}
                            <div className="col-12 mt-4 pt-3 border-top">
                                <div className="row g-3">
                                    <div className="col-12 col-md-6">
                                        <label className="form-label text-muted d-flex align-items-center gap-2">
                                            <IconFileText size={16} /> Tipo de documento
                                        </label>
                                        <select className="form-select" value={formData.document_type} onChange={(e) => handleChange("document_type", e.target.value)} disabled={isSaving}>
                                            {EXPENSE_DOCUMENT_TYPES.map((doc) => (
                                                <option key={doc.value} value={doc.value}>
                                                    {doc.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="col-12 col-md-6">
                                        <label className="form-label text-muted">N° Boleta / Factura</label>
                                        <input type="text" className="form-control" placeholder={formData.document_type === "none" ? "No aplica" : "Ej: 001452"} value={formData.document_number} onChange={(e) => handleChange("document_number", e.target.value)} disabled={isSaving || formData.document_type === "none"} />
                                    </div>

                                    {Boolean(formData.company_id) && (
                                        <div className="col-12">
                                            <div className="card border-0 bg-info-subtle rounded-3 p-3">
                                                <label className="form-check form-switch cursor-pointer m-0">
                                                    <input className="form-check-input" type="checkbox" checked={formData.is_reimbursable} onChange={(e) => handleChange("is_reimbursable", e.target.checked)} disabled={isSaving} />
                                                    <span className="form-check-label text-info-emphasis fw-medium">Pagado con fondos personales (gasto reembolsable por la empresa)</span>
                                                </label>
                                            </div>
                                        </div>
                                    )}

                                    <div className="col-12">
                                        <label className="form-label text-muted d-flex align-items-center gap-2">
                                            <IconNotes size={16} /> Notas adicionales
                                        </label>
                                        <textarea className="form-control bg-light border-0" rows="2" placeholder="Detalles opcionales sobre este movimiento..." value={formData.description} onChange={(e) => handleChange("description", e.target.value)} disabled={isSaving} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Modal.Body>

                <Modal.Footer className="border-top-0 py-3 px-4 px-md-5 justify-content-end">
                    <button type="button" className="btn btn-link text-muted text-decoration-none" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </button>

                    <Button type="submit" variant="primary" loading={isSaving} className="rounded-pill px-4 shadow-sm">
                        {!isSaving && <IconCheck size={16} className="me-2" />}
                        {isEditing ? "Actualizar Gasto" : "Guardar Gasto"}
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
