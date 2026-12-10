import { useEffect, useState } from "react";
import { Modal } from "@/shared/components/Modal/Modal";
import { Button } from "@/shared/components/Button";

const formatCurrency = (val, currency = "CLP") =>
    new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency,
        maximumFractionDigits: currency === "CLP" ? 0 : 2,
    }).format(val || 0);

export const DebtPaymentModal = ({ isOpen, onClose, debt = null, preselectedInstallment = null, onSubmit, isSaving = false }) => {
    const [form, setForm] = useState({
        installmentId: "",
        amount: "",
        paidDate: new Date().toISOString().split("T")[0],
        registerExpense: true,
        notes: "",
    });
    const [error, setError] = useState("");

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
                registerExpense: true,
                notes: "",
            });
        } else {
            setForm({
                installmentId: "",
                amount: String(debt.remainingAmount),
                paidDate: today,
                registerExpense: true,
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

    const handleSubmit = async (e) => {
        e.preventDefault();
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

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={`Registrar Pago · ${debt.title || debt.creditorName}`}
            footer={
                <div className="d-flex justify-content-end gap-2 w-100">
                    <Button type="button" variant="outline-secondary" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" form="debt-payment-form" variant="primary" disabled={isSaving}>
                        {isSaving ? "Registrando..." : "Confirmar Pago"}
                    </Button>
                </div>
            }
        >
            <form id="debt-payment-form" onSubmit={handleSubmit}>
                <div className="card bg-light border-0 mb-3">
                    <div className="card-body py-2 px-3 d-flex justify-content-between align-items-center">
                        <div>
                            <div className="text-muted small">Acreedor: {debt.creditorName}</div>
                            <div className="fw-semibold">Saldo pendiente: {formatCurrency(debt.remainingAmount, debt.currency)}</div>
                        </div>
                        <span className="badge bg-azure-lt">{debt.progressPercentage}% pagado</span>
                    </div>
                </div>

                {debt.paymentMode === "installments" && pendingInstallments.length > 0 && (
                    <div className="mb-3">
                        <label className="form-label">Cuota a pagar</label>
                        <select className="form-select" value={form.installmentId} onChange={(e) => handleSelectInstallment(e.target.value)}>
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
                        <label className="form-label required">Monto a pagar ({debt.currency})</label>
                        <input
                            type="number"
                            step="0.01"
                            min="0.01"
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
                        <label className="form-label required">Fecha de pago</label>
                        <input type="date" className="form-control" value={form.paidDate} onChange={(e) => setForm((prev) => ({ ...prev, paidDate: e.target.value }))} />
                    </div>

                    <div className="col-12">
                        <label className="form-check form-switch">
                            <input type="checkbox" className="form-check-input" checked={form.registerExpense} onChange={(e) => setForm((prev) => ({ ...prev, registerExpense: e.target.checked }))} />
                            <span className="form-check-label">Registrar automáticamente este pago en Control de Gastos</span>
                        </label>
                    </div>

                    <div className="col-12">
                        <label className="form-label">Nota / Comprobante</label>
                        <input type="text" className="form-control" placeholder="Ej: Transferencia bancaria #84920" value={form.notes} onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))} />
                    </div>
                </div>
            </form>
        </Modal>
    );
};
