import { useEffect, useState } from "react";
import { Modal } from "@/shared/components/Modal";
import { Button } from "@/shared/components/Button";
import { IconPaperclip, IconX } from "@tabler/icons-react";
import { DEBT_DIRECTIONS } from "../constants/debtConstants";

const formatCurrency = (val, currency = "CLP") =>
    new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency,
        maximumFractionDigits: currency === "CLP" ? 0 : 2,
    }).format(val || 0);

const getCurrentDateTimeLocal = () => {
    const now = new Date();
    const offset = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - offset).toISOString().slice(0, 16);
};

export const DebtPaymentModal = ({ isOpen, onClose, debt = null, preselectedInstallment = null, onSubmit, isSaving = false }) => {
    const [form, setForm] = useState({
        installmentId: "",
        amount: "",
        paidDate: new Date().toISOString().split("T")[0],
        paidAt: getCurrentDateTimeLocal(),
        registerExpense: true,
        paymentReference: "",
        receiptFile: null,
        notes: "",
    });
    const [error, setError] = useState("");

    const isReceivable = debt?.direction === DEBT_DIRECTIONS.RECEIVABLE;

    const pendingInstallments = (debt?.installments || []).filter((inst) => ["pending", "partial", "expired"].includes(inst.status));

    useEffect(() => {
        if (!isOpen || !debt) return;

        setError("");
        const today = new Date().toISOString().split("T")[0];

        if (debt.paymentMode === "installments") {
            const target = preselectedInstallment || pendingInstallments[0] || null;
            setForm({
                installmentId: target ? String(target.id) : "",
                amount: target ? String(target.remainingAmount) : String(debt.remainingAmount),
                paidDate: today,
                paidAt: getCurrentDateTimeLocal(),
                registerExpense: true,
                paymentReference: "",
                receiptFile: null,
                notes: "",
            });
        } else {
            setForm({
                installmentId: "",
                amount: String(debt.remainingAmount),
                paidDate: today,
                paidAt: getCurrentDateTimeLocal(),
                registerExpense: true,
                paymentReference: "",
                receiptFile: null,
                notes: "",
            });
        }
    }, [isOpen, debt, preselectedInstallment]);

    if (!debt) return null;

    const handleSelectInstallment = (installmentId) => {
        const found = pendingInstallments.find((i) => String(i.id) === String(installmentId));
        setForm((prev) => ({
            ...prev,
            installmentId,
            amount: found ? String(found.remainingAmount) : prev.amount,
        }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files?.[0] || null;
        if (file && file.size > 5 * 1024 * 1024) {
            setError("El comprobante no debe superar los 5 MB.");
            return;
        }
        setError("");
        setForm((prev) => ({ ...prev, receiptFile: file }));
    };

    const handleFormSubmit = async (e) => {
        e?.preventDefault?.();
        const numericAmount = parseFloat(form.amount);

        if (!numericAmount || numericAmount <= 0) {
            setError("Ingresa un monto válido mayor a 0.");
            return;
        }

        await onSubmit({
            debtId: debt.id,
            paymentForm: form,
        });
        onClose();
    };

    const modalTitle = `${isReceivable ? "Registrar Cobro" : "Registrar Pago"} · ${debt.title || debt.creditorName}`;

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="md" disableClose={isSaving}>
            <Modal.Header>{modalTitle}</Modal.Header>

            <form onSubmit={handleFormSubmit} noValidate>
                <Modal.Body>
                    <div className="card bg-light border-0 mb-3">
                        <div className="card-body py-2 px-3 d-flex justify-content-between align-items-center">
                            <div>
                                <div className="text-muted small">
                                    {isReceivable ? "Deudor:" : "Acreedor:"} {debt.creditorName}
                                </div>
                                <div className="fw-semibold">Saldo pendiente: {formatCurrency(debt.remainingAmount, debt.currency)}</div>
                            </div>
                            <span className={`badge ${isReceivable ? "bg-teal-lt text-teal" : "bg-azure-lt text-azure"}`}>
                                {debt.progressPercentage}% {isReceivable ? "cobrado" : "pagado"}
                            </span>
                        </div>
                    </div>

                    {debt.paymentMode === "installments" && pendingInstallments.length > 0 && (
                        <div className="mb-3">
                            <label className="form-label">Cuota a {isReceivable ? "cobrar" : "pagar"}</label>
                            <select className="form-select" value={form.installmentId} disabled={isSaving} onChange={(e) => handleSelectInstallment(e.target.value)}>
                                {pendingInstallments.map((inst) => (
                                    <option key={inst.id} value={inst.id}>
                                        Cuota #{inst.installmentNumber} · Vence {inst.dueDate} · Saldo: {formatCurrency(inst.remainingAmount, debt.currency)}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}

                    <div className="row g-3">
                        <div className="col-12 col-md-6">
                            <label className="form-label required">
                                Monto a {isReceivable ? "cobrar" : "pagar"} ({debt.currency})
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                min="0.01"
                                disabled={isSaving}
                                className={`form-control ${error ? "is-invalid" : ""}`}
                                value={form.amount}
                                onChange={(e) => {
                                    setForm((prev) => ({ ...prev, amount: e.target.value }));
                                    setError("");
                                }}
                            />
                            {error && <div className="invalid-feedback">{error}</div>}
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label required">Fecha y hora de {isReceivable ? "cobro" : "pago"}</label>
                            <input type="datetime-local" className="form-control" disabled={isSaving} value={form.paidAt} onChange={(e) => setForm((prev) => ({ ...prev, paidAt: e.target.value }))} />
                        </div>

                        <div className="col-12">
                            <label className="form-check form-switch">
                                <input type="checkbox" className="form-check-input" disabled={isSaving} checked={form.registerExpense} onChange={(e) => setForm((prev) => ({ ...prev, registerExpense: e.target.checked }))} />
                                <span className="form-check-label">{isReceivable ? "Registrar automáticamente este cobro como ingreso en Finanzas" : "Registrar automáticamente este pago como egreso en Control de Gastos"}</span>
                            </label>
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label">N° Operación / Referencia</label>
                            <input type="text" className="form-control" disabled={isSaving} placeholder="Ej: TEF #84920, Boleta 123..." value={form.paymentReference} onChange={(e) => setForm((prev) => ({ ...prev, paymentReference: e.target.value }))} />
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label">Comprobante (PDF o Imagen, máx 5MB)</label>
                            {form.receiptFile ? (
                                <div className="input-group">
                                    <span className="form-control text-truncate small d-flex align-items-center gap-1">
                                        <IconPaperclip size={14} className="text-primary flex-shrink-0" />
                                        <span className="text-truncate">{form.receiptFile.name}</span>
                                    </span>
                                    <button type="button" className="btn btn-outline-danger" title="Quitar archivo" disabled={isSaving} onClick={() => setForm((prev) => ({ ...prev, receiptFile: null }))}>
                                        <IconX size={15} />
                                    </button>
                                </div>
                            ) : (
                                <input type="file" accept=".pdf,image/jpeg,image/png,image/webp" className="form-control" disabled={isSaving} onChange={handleFileChange} />
                            )}
                        </div>

                        <div className="col-12">
                            <label className="form-label">Observaciones</label>
                            <input type="text" className="form-control" disabled={isSaving} placeholder="Detalle adicional del movimiento..." value={form.notes} onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))} />
                        </div>
                    </div>
                </Modal.Body>

                <Modal.Footer className="justify-content-end gap-2">
                    <Button type="button" variant="outline-secondary" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant={isReceivable ? "teal" : "primary"} loading={isSaving} disabled={isSaving}>
                        {isReceivable ? "Confirmar Cobro" : "Confirmar Pago"}
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
