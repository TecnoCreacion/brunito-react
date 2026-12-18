import { useEffect, useState } from "react";
import { Modal } from "@/shared/components/Modal";
import { Button } from "@/shared/components/Button";
import { IconArrowDownLeft, IconArrowUpRight, IconCalculator } from "@tabler/icons-react";
import { INITIAL_DEBT_FORM } from "../models/debtModel";
import { CALCULATION_SOURCE_LABELS, CREDITOR_TYPES, DEBT_DIRECTIONS, PAYMENT_MODES } from "../constants/debtConstants";

const formatCurrency = (val, currency = "CLP") =>
    new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency,
        maximumFractionDigits: currency === "CLP" ? 0 : 2,
    }).format(val || 0);

export const DebtFormModal = ({ isOpen, onClose, initialData = null, defaultCompanyId = null, defaultDirection = DEBT_DIRECTIONS.PAYABLE, companies = [], onSimulate, isSimulating = false, onSubmit, isSaving = false }) => {
    const isEditing = Boolean(initialData?.id);
    const hasPayments = isEditing && (Number(initialData?.paidAmount || 0) > 0 || (initialData?.installments || []).some((i) => ["paid", "partial"].includes(i.status)));

    const [formData, setFormData] = useState({ ...INITIAL_DEBT_FORM, total: "" });
    const [simulation, setSimulation] = useState(null);
    const [errors, setErrors] = useState({});

    const activeCompany = companies.find((c) => Number(c.id) === Number(formData.companyId));
    const currency = initialData?.currency || activeCompany?.currency || "CLP";
    const isReceivable = formData.direction === DEBT_DIRECTIONS.RECEIVABLE;

    useEffect(() => {
        if (!isOpen) return;

        setErrors({});
        setSimulation(null);

        if (initialData) {
            setFormData({
                companyId: initialData.companyId ?? null,
                storeId: initialData.storeId ?? null,
                direction: initialData.direction ?? DEBT_DIRECTIONS.PAYABLE,
                title: initialData.title ?? "",
                creditorName: initialData.creditorName ?? "",
                creditorType: initialData.creditorType ?? "bank",
                paymentMode: initialData.paymentMode ?? "installments",
                amount: initialData.amount ? String(initialData.amount) : "",
                total: initialData.total ? String(initialData.total) : initialData.amount ? String(initialData.amount) : "",
                taxes: initialData.taxes ? String(initialData.taxes) : "0",
                interestRate: initialData.interestRate !== null && initialData.interestRate !== undefined ? String(initialData.interestRate) : "",
                bankFees: initialData.bankFees ? String(initialData.bankFees) : "0",
                installmentFixed: Boolean(initialData.installmentFixed ?? true),
                installmentNumber: initialData.installmentNumber ? String(initialData.installmentNumber) : "12",
                installmentAmount: initialData.installmentAmount !== null && initialData.installmentAmount !== undefined ? String(initialData.installmentAmount) : "",
                requestDate: initialData.requestDate || new Date().toISOString().split("T")[0],
                dateFirst: initialData.dateFirst || "",
                paymentMethod: initialData.paymentMethod || "transfer",
                description: initialData.description || "",
            });
        } else {
            const nextMonth = new Date();
            nextMonth.setMonth(nextMonth.getMonth() + 1);

            setFormData({
                ...INITIAL_DEBT_FORM,
                total: "",
                companyId: defaultCompanyId ?? null,
                direction: defaultDirection || DEBT_DIRECTIONS.PAYABLE,
                dateFirst: nextMonth.toISOString().split("T")[0],
            });
        }
    }, [isOpen, initialData, defaultCompanyId, defaultDirection]);

    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: null }));
        }
    };

    const handleSimulate = async () => {
        if (!onSimulate || !formData.amount || Number(formData.amount) <= 0) {
            setErrors((prev) => ({ ...prev, amount: "Ingresa un monto capital válido para simular." }));
            return;
        }

        try {
            const result = await onSimulate(formData);
            setSimulation(result);
        } catch (err) {
            console.error(err);
        }
    };

    const validate = () => {
        const nextErrors = {};
        if (!String(formData.title).trim()) {
            nextErrors.title = "El concepto del compromiso es obligatorio.";
        }
        if (!String(formData.creditorName).trim()) {
            nextErrors.creditorName = isReceivable ? "Indica el cliente o persona que te debe." : "Indica el banco, proveedor o acreedor.";
        }
        if (!formData.amount || Number(formData.amount) <= 0) {
            nextErrors.amount = "El monto debe ser mayor a 0.";
        }

        if (hasPayments) {
            const numericTotal = Number(formData.total);
            if (!formData.total || Number.isNaN(numericTotal) || numericTotal <= 0) {
                nextErrors.total = "El monto total debe ser mayor a 0.";
            }
        } else if (formData.paymentMode === "installments") {
            if (!formData.installmentNumber || Number(formData.installmentNumber) < 1) {
                nextErrors.installmentNumber = "Debe tener al menos 1 cuota.";
            }
            if (!formData.dateFirst) {
                nextErrors.dateFirst = "Selecciona la fecha de vencimiento de la primera cuota.";
            }
        }

        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    };

    const handleFormSubmit = async (e) => {
        e?.preventDefault?.();
        if (!validate()) return;

        await onSubmit(formData);
        onClose();
    };

    const modalTitle = isEditing ? (isReceivable ? "Editar Cuenta por Cobrar" : "Editar Deuda por Pagar") : isReceivable ? "Nueva Cuenta por Cobrar (Me deben)" : "Nueva Deuda por Pagar (Debo)";

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="lg" disableClose={isSaving}>
            <Modal.Header>{modalTitle}</Modal.Header>

            <form onSubmit={handleFormSubmit} noValidate>
                <Modal.Body>
                    {hasPayments && (
                        <div className="alert alert-info py-2 small mb-3">
                            Este registro ya tiene cuotas pagadas o abonos. Puedes editar sus datos descriptivos y el <strong>total del compromiso</strong>; las cuotas ya ingresadas se tomarán como referencia pero no serán editadas.
                        </div>
                    )}

                    <div className="row g-3">
                        <div className="col-12">
                            <label className="form-label">Tipo de compromiso</label>
                            <div className="btn-group w-100" role="group" aria-label="Dirección de la deuda">
                                <button type="button" disabled={hasPayments} className={`btn ${!isReceivable ? "btn-danger" : "btn-outline-danger"} d-inline-flex align-items-center justify-content-center gap-2`} onClick={() => handleChange("direction", DEBT_DIRECTIONS.PAYABLE)}>
                                    <IconArrowUpRight size={16} />
                                    <span>Por Pagar (Yo debo · Impacta Egresos)</span>
                                </button>
                                <button type="button" disabled={hasPayments} className={`btn ${isReceivable ? "btn-teal" : "btn-outline-teal"} d-inline-flex align-items-center justify-content-center gap-2`} onClick={() => handleChange("direction", DEBT_DIRECTIONS.RECEIVABLE)}>
                                    <IconArrowDownLeft size={16} />
                                    <span>Por Cobrar (Me deben · Impacta Ingresos)</span>
                                </button>
                            </div>
                        </div>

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
                            <label className="form-label required">Concepto / Motivo</label>
                            <input type="text" className={`form-control ${errors.title ? "is-invalid" : ""}`} placeholder={isReceivable ? "Ej: Venta a crédito, Préstamo personal, Factura por cobrar..." : "Ej: Crédito automotriz, Factura proveedor insumos..."} value={formData.title} onChange={(e) => handleChange("title", e.target.value)} />
                            {errors.title && <div className="invalid-feedback">{errors.title}</div>}
                        </div>

                        <div className="col-12 col-md-5">
                            <label className="form-label">{isReceivable ? "Tipo de deudor" : "Tipo de acreedor"}</label>
                            <select className="form-select" value={formData.creditorType} onChange={(e) => handleChange("creditorType", e.target.value)}>
                                {CREDITOR_TYPES.map((t) => (
                                    <option key={t.value} value={t.value}>
                                        {t.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label required">{isReceivable ? "Deudor (Cliente / Persona / Empresa)" : "Acreedor (Banco / Proveedor / Persona)"}</label>
                            <input type="text" className={`form-control ${errors.creditorName ? "is-invalid" : ""}`} placeholder={isReceivable ? "Ej: Juan Pérez, Comercializadora Norte..." : "Ej: Banco de Chile, Falabella..."} value={formData.creditorName} onChange={(e) => handleChange("creditorName", e.target.value)} />
                            {errors.creditorName && <div className="invalid-feedback">{errors.creditorName}</div>}
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label">Modalidad de {isReceivable ? "cobro" : "pago"}</label>
                            <select className="form-select" value={formData.paymentMode} disabled={hasPayments} onChange={(e) => handleChange("paymentMode", e.target.value)}>
                                {PAYMENT_MODES.map((m) => (
                                    <option key={m.value} value={m.value}>
                                        {m.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-12 col-md-4">
                            <label className="form-label required">Monto capital ({currency})</label>
                            <input type="number" step="0.01" min="0" disabled={hasPayments} className={`form-control ${errors.amount ? "is-invalid" : ""}`} value={formData.amount} onChange={(e) => handleChange("amount", e.target.value)} />
                            {errors.amount && <div className="invalid-feedback">{errors.amount}</div>}
                        </div>

                        {hasPayments ? (
                            <div className="col-12 col-md-8">
                                <label className="form-label required">Total actualizado ({currency})</label>
                                <input type="number" step="0.01" min="0.01" className={`form-control ${errors.total ? "is-invalid" : ""}`} value={formData.total} onChange={(e) => handleChange("total", e.target.value)} />
                                {errors.total ? <div className="invalid-feedback">{errors.total}</div> : <div className="form-text">Las cuotas ya ingresadas se tomarán como referencia pero no serán editadas.</div>}
                            </div>
                        ) : (
                            <>
                                <div className="col-12 col-md-4">
                                    <label className="form-label">Interés mensual (%)</label>
                                    <input type="number" step="0.01" min="0" max="100" placeholder="Opcional" className="form-control" value={formData.interestRate} onChange={(e) => handleChange("interestRate", e.target.value)} />
                                </div>

                                <div className="col-12 col-md-4">
                                    <label className="form-label">Cargos / Comisiones</label>
                                    <input type="number" step="0.01" min="0" className="form-control" value={formData.bankFees} onChange={(e) => handleChange("bankFees", e.target.value)} />
                                </div>
                            </>
                        )}

                        {formData.paymentMode === "installments" && !hasPayments && (
                            <>
                                <div className="col-12 col-md-4">
                                    <label className="form-label required">N° de cuotas</label>
                                    <input type="number" min="1" max="360" className={`form-control ${errors.installmentNumber ? "is-invalid" : ""}`} value={formData.installmentNumber} onChange={(e) => handleChange("installmentNumber", e.target.value)} />
                                    {errors.installmentNumber && <div className="invalid-feedback">{errors.installmentNumber}</div>}
                                </div>

                                <div className="col-12 col-md-4">
                                    <label className="form-label">Valor cuota manual (opcional)</label>
                                    <input type="number" step="0.01" min="0" placeholder="Auto si vacío" className="form-control" value={formData.installmentAmount} onChange={(e) => handleChange("installmentAmount", e.target.value)} />
                                </div>

                                <div className="col-12 col-md-4">
                                    <label className="form-label required">1er vencimiento</label>
                                    <input type="date" className={`form-control ${errors.dateFirst ? "is-invalid" : ""}`} value={formData.dateFirst} onChange={(e) => handleChange("dateFirst", e.target.value)} />
                                    {errors.dateFirst && <div className="invalid-feedback">{errors.dateFirst}</div>}
                                </div>

                                <div className="col-12">
                                    <div className="card bg-light border-0">
                                        <div className="card-body py-2 px-3 d-flex flex-wrap align-items-center justify-content-between gap-2">
                                            <div>
                                                {simulation ? (
                                                    <div className="small">
                                                        <span className="text-muted">Cuota estimada: </span>
                                                        <strong className="text-primary fs-4">{formatCurrency(simulation.installmentAmount, currency)}</strong>
                                                        <span className="text-muted ms-2">(Total: {formatCurrency(simulation.total, currency)})</span>
                                                        <div className="text-muted" style={{ fontSize: "0.75rem" }}>
                                                            {CALCULATION_SOURCE_LABELS[simulation.calculationSource] || ""}
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <span className="text-muted small">Simula el valor de cada cuota según interés, cargos o historial.</span>
                                                )}
                                            </div>

                                            <Button type="button" size="sm" variant="outline-primary" onClick={handleSimulate} disabled={isSimulating} className="d-inline-flex align-items-center gap-1">
                                                <IconCalculator size={15} />
                                                <span>{isSimulating ? "Calculando..." : "Simular Cuota"}</span>
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}

                        <div className="col-12">
                            <label className="form-label">Notas o condiciones</label>
                            <textarea rows="2" className="form-control" placeholder="Observaciones, número de operación, acuerdo..." value={formData.description} onChange={(e) => handleChange("description", e.target.value)} />
                        </div>
                    </div>
                </Modal.Body>

                <Modal.Footer className="justify-content-end gap-2">
                    <Button type="button" variant="outline-secondary" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant={isReceivable ? "teal" : "primary"} loading={isSaving} disabled={isSaving}>
                        {isEditing ? "Guardar Cambios" : "Registrar Compromiso"}
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
